"use strict";
/* APEX NEXUS Fase 3 (v76): sinkron penuh dua arah (proyek mesin + APEX CAD +
   arsip) per pemilik, antrean offline, salinan konflik, penanda perangkat,
   hapus lunak/tombstone, berkas besar ke bucket apex-files, berbagi tautan
   bertoken (hash saja ke server), riwayat versi + pulihkan, cadangan satu
   tombol JSON/ZIP + impor. Aplikasi terpisah tidak disentuh. */
(function () {
  var VERSI = "v79";
  var MESIN = ["design", "animasi", "pemindai", "chatbot", "appbuilder",
    "studio", "backsound", "injection", "induk"];
  var BATAS_BESAR = 200 * 1024; /* JSON di atas ini naik ke bucket apex-files */
  var MAKS_SNAPSHOT = 20;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function sekarang() { return new Date().toISOString(); }
  function clone(v) { return v === undefined ? null : JSON.parse(JSON.stringify(v)); }

  /* ---------- hash + id deterministik + token ---------- */
  function stabil(v) {
    if (v === null || typeof v !== "object") return JSON.stringify(v);
    if (Array.isArray(v)) return "[" + v.map(stabil).join(",") + "]";
    return "{" + Object.keys(v).sort().map(function (k) {
      return JSON.stringify(k) + ":" + stabil(v[k]);
    }).join(",") + "}";
  }
  function hexDari(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) {
      return ("0" + b.toString(16)).slice(-2);
    }).join("");
  }
  function sha256hex(teks) {
    var data = new TextEncoder().encode(String(teks));
    if (typeof crypto !== "undefined" && crypto.subtle && crypto.subtle.digest)
      return crypto.subtle.digest("SHA-256", data).then(hexDari);
    /* Cadangan FNV-1a 64-bit (hanya bila WebCrypto tidak ada). */
    var h1 = 0x811c9dc5, h2 = 0x01000193, out = "";
    for (var r = 0; r < 8; r++) {
      var h = (h1 ^ r) >>> 0;
      for (var i = 0; i < data.length; i++) { h ^= data[i]; h = Math.imul(h, h2) >>> 0; }
      out += ("0000000" + h.toString(16)).slice(-8);
    }
    return Promise.resolve(out);
  }
  function hashData(data) { return sha256hex(stabil(data === undefined ? null : data)); }
  function uuidDariHash(hex) {
    var h = String(hex).replace(/[^0-9a-f]/gi, "").toLowerCase();
    while (h.length < 32) h += h;
    return h.slice(0, 8) + "-" + h.slice(8, 12) + "-5" + h.slice(13, 16) +
      "-" + "89ab"[parseInt(h[16], 16) % 4] + h.slice(17, 20) + "-" + h.slice(20, 32);
  }
  function uuidAcak() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
    var b = new Uint8Array(16); crypto.getRandomValues(b);
    b[6] = (b[6] & 0x0f) | 0x50; b[8] = (b[8] & 0x3f) | 0x80;
    var h = hexDari(b.buffer);
    return h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) +
      "-" + h.slice(16, 20) + "-" + h.slice(20, 32);
  }
  function tokenAcak() {
    var b = new Uint8Array(32); crypto.getRandomValues(b); /* 256 bit */
    var s = "";
    b.forEach(function (x) { s += String.fromCharCode(x); });
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  /* ---------- ZIP stored: tulis + baca (stored & deflate) ---------- */
  var CRC_TABLE = null;
  function crc32(bytes) {
    if (!CRC_TABLE) {
      CRC_TABLE = [];
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        CRC_TABLE[n] = c >>> 0;
      }
    }
    var crc = 0xffffffff;
    for (var i = 0; i < bytes.length; i++)
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }
  function zipBytes(files) {
    var enc = new TextEncoder(), chunks = [], central = [], offset = 0;
    files.forEach(function (f) {
      var name = enc.encode(f.name);
      var data = f.data instanceof Uint8Array ? f.data : enc.encode(String(f.data || ""));
      var crc = crc32(data);
      var head = new DataView(new ArrayBuffer(30));
      head.setUint32(0, 0x04034b50, true); head.setUint16(4, 20, true);
      head.setUint32(14, crc, true);
      head.setUint32(18, data.length, true); head.setUint32(22, data.length, true);
      head.setUint16(26, name.length, true);
      chunks.push(new Uint8Array(head.buffer), name, data);
      var cen = new DataView(new ArrayBuffer(46));
      cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true);
      cen.setUint16(6, 20, true); cen.setUint32(16, crc, true);
      cen.setUint32(20, data.length, true); cen.setUint32(24, data.length, true);
      cen.setUint16(28, name.length, true); cen.setUint32(42, offset, true);
      central.push(new Uint8Array(cen.buffer), name);
      offset += 30 + name.length + data.length;
    });
    var cenSize = central.reduce(function (s, c) { return s + c.length; }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, cenSize, true); end.setUint32(16, offset, true);
    var semua = chunks.concat(central, [new Uint8Array(end.buffer)]);
    var total = semua.reduce(function (s, c) { return s + c.length; }, 0);
    var out = new Uint8Array(total), pos = 0;
    semua.forEach(function (c) { out.set(c, pos); pos += c.length; });
    return out;
  }
  function zipBaca(bytes) {
    var dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var dec = new TextDecoder(), hasil = [], janji = [];
    var pos = 0;
    while (pos + 30 <= bytes.length && dv.getUint32(pos, true) === 0x04034b50) {
      var metode = dv.getUint16(pos + 8, true);
      var ukuran = dv.getUint32(pos + 18, true);
      var namaLen = dv.getUint16(pos + 26, true);
      var extraLen = dv.getUint16(pos + 28, true);
      var nama = dec.decode(bytes.slice(pos + 30, pos + 30 + namaLen));
      var awal = pos + 30 + namaLen + extraLen;
      var isi = bytes.slice(awal, awal + ukuran);
      (function (nama, metode, isi) {
        if (metode === 0) hasil.push({ name: nama, data: isi });
        else if (metode === 8 && typeof DecompressionStream !== "undefined") {
          janji.push(new Response(new Blob([isi]).stream()
            .pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()
            .then(function (buf) { hasil.push({ name: nama, data: new Uint8Array(buf) }); }));
        } else throw new Error("ZIP metode " + metode + " tidak didukung di perangkat ini.");
      })(nama, metode, isi);
      pos = awal + ukuran;
    }
    if (!hasil.length && !janji.length) throw new Error("Berkas bukan ZIP yang dikenal.");
    return Promise.all(janji).then(function () { return hasil; });
  }

  /* ---------- ringkasan data (banding versi) ---------- */
  function hitungEntitas(v, dalam) {
    if (!v || typeof v !== "object" || dalam > 6) return 0;
    if (Array.isArray(v.entities)) return v.entities.length;
    var n = 0;
    Object.keys(v).forEach(function (k) {
      if (k === "_f3") return;
      var x = v[k];
      if (Array.isArray(x)) n += x.length;
      else if (x && typeof x === "object") n += hitungEntitas(x, dalam + 1);
    });
    return n;
  }
  function ringkasData(data) {
    var teks = stabil(data === undefined ? null : data);
    return { ukuran: new TextEncoder().encode(teks).length,
      entitas: hitungEntitas(data, 0) };
  }
  function formatUkuran(n) {
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1).replace(".", ",") + " KB";
    return (n / 1048576).toFixed(2).replace(".", ",") + " MB";
  }
  function formatWaktu(iso) {
    if (!iso) return "-";
    try { return new Date(iso).toLocaleString("id-ID"); } catch (e) { return String(iso); }
  }

  /* ---------- penyimpanan lokal ---------- */
  var memKv = {};
  function bukaDb(nama, stores) {
    return new Promise(function (res) {
      if (typeof indexedDB === "undefined") { res(null); return; }
      var r;
      try { r = indexedDB.open(nama, 1); } catch (e) { res(null); return; }
      r.onupgradeneeded = function () {
        stores.forEach(function (s) {
          if (!r.result.objectStoreNames.contains(s))
            r.result.createObjectStore(s, s === "kv" ? undefined : { keyPath: "id" });
        });
      };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { res(null); };
      r.onblocked = function () { res(null); };
    });
  }
  function dbTx(db, store, mode, fn) {
    return new Promise(function (res, rej) {
      if (!db) { rej(new Error("IndexedDB tidak ada")); return; }
      var tx = db.transaction(store, mode), st = tx.objectStore(store), req;
      try { req = fn(st); } catch (e) { rej(e); return; }
      tx.oncomplete = function () { db.close(); res(req && req.result); };
      tx.onerror = function () { db.close(); rej(tx.error || new Error("IndexedDB gagal")); };
    });
  }
  /* kv generik: apex-fase3 (butir/antrean/snapshot) & apex-fase2 (mesin) */
  function kv(dbNama) {
    return {
      semua: function () {
        return bukaDb(dbNama, ["kv"]).then(function (db) {
          if (!db) throw new Error("tanpa idb");
          return Promise.all([
            dbTx(db, "kv", "readonly", function (st) { return st.getAllKeys(); }),
            bukaDb(dbNama, ["kv"]).then(function (db2) {
              return dbTx(db2, "kv", "readonly", function (st) { return st.getAll(); });
            })
          ]).then(function (r) {
            var out = {};
            (r[0] || []).forEach(function (k, i) { out[String(k)] = r[1][i]; });
            return out;
          });
        }).catch(function () {
          var out = {}, pre = dbNama + ":";
          try {
            for (var i = 0; i < localStorage.length; i++) {
              var k = localStorage.key(i);
              if (k && k.indexOf(pre) === 0) out[k.slice(pre.length)] = JSON.parse(localStorage.getItem(k));
            }
          } catch (e) {
            Object.keys(memKv).forEach(function (k) {
              if (k.indexOf(pre) === 0) out[k.slice(pre.length)] = memKv[k];
            });
          }
          return out;
        });
      },
      set: function (k, v) {
        var val = clone(v);
        return bukaDb(dbNama, ["kv"]).then(function (db) {
          return dbTx(db, "kv", "readwrite", function (st) { return st.put(val, k); });
        }).catch(function () {
          try { localStorage.setItem(dbNama + ":" + k, JSON.stringify(val)); }
          catch (e) { memKv[dbNama + ":" + k] = val; }
        }).then(function () { return val; });
      },
      del: function (k) {
        return bukaDb(dbNama, ["kv"]).then(function (db) {
          return dbTx(db, "kv", "readwrite", function (st) { return st.delete(k); });
        }).catch(function () {
          try { localStorage.removeItem(dbNama + ":" + k); } catch (e) {}
          delete memKv[dbNama + ":" + k];
        });
      }
    };
  }
  var f3kv = kv("apex-fase3"), f2kv = kv("apex-fase2");
  function cadSemua() {
    return bukaDb("apex-cad", ["projects", "files", "assets", "queue"]).then(function (db) {
      return dbTx(db, "projects", "readonly", function (st) { return st.getAll(); });
    }).then(function (rows) { return rows || []; }).catch(function () { return []; });
  }
  function cadPut(rec) {
    return bukaDb("apex-cad", ["projects", "files", "assets", "queue"]).then(function (db) {
      return dbTx(db, "projects", "readwrite", function (st) { return st.put(clone(rec)); });
    }).catch(function () {});
  }

  /* ---------- perangkat ---------- */
  function tebakPerangkat() {
    var ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
    var jenis = /iPad|Tablet/i.test(ua) ? "Tablet"
      : /Android|iPhone|Mobile/i.test(ua) ? "HP" : "Komputer";
    var peramban = /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome"
      : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "Peramban";
    return jenis + " · " + peramban;
  }
  var perangkatCache = null;
  function perangkat() {
    if (perangkatCache) return Promise.resolve(perangkatCache);
    return f3kv.semua().then(function (semua) {
      var p = semua["meta:perangkat"];
      if (!p || !p.id) {
        p = { id: uuidAcak(), nama: tebakPerangkat() };
        return f3kv.set("meta:perangkat", p).then(function () {
          perangkatCache = p; return p;
        });
      }
      perangkatCache = p; return p;
    });
  }

  /* ---------- model butir ---------- */
  /* butir: {kunci, jenis: mesin|cad|arsip|berkas, mesin, idLokal, idServer,
     nama, data, versi, baseVersi, baseHash, hash, diubah, dihapus,
     perangkat, kotor, konflikDari} */
  function kunciMesin(mesin, kunciLokal) { return "mesin:" + mesin + ":" + kunciLokal; }
  function namaMesin(mesin, kunciLokal, data) {
    if (data && typeof data === "object" && (data.nama || data.name || data.judul))
      return String(data.nama || data.name || data.judul);
    return mesin + " · " + kunciLokal;
  }
  function muatButir() {
    return f3kv.semua().then(function (semua) {
      var out = {};
      Object.keys(semua).forEach(function (k) {
        if (k.indexOf("butir:") === 0 && semua[k]) out[semua[k].kunci] = semua[k];
      });
      return out;
    });
  }
  function simpanButir(b) { return f3kv.set("butir:" + b.kunci, b).then(function () { return b; }); }
  function muatAntrean() {
    return f3kv.semua().then(function (s) {
      return Array.isArray(s["antrean"]) ? s["antrean"] : [];
    });
  }
  /* Antrean diubah berurutan (mutex rantai) agar tulis paralel tidak saling
     menimpa dan menghilangkan operasi. */
  var antreanRantai = Promise.resolve();
  function ubahAntrean(fn) {
    antreanRantai = antreanRantai.then(function () {
      return muatAntrean().then(fn);
    }).catch(function () {});
    return antreanRantai;
  }
  function tambahAntre(kunci) {
    return ubahAntrean(function (a) {
      if (!a.some(function (x) { return x.kunci === kunci; })) {
        a.push({ kunci: kunci, sejak: sekarang(), coba: 0 });
        return f3kv.set("antrean", a);
      }
    });
  }
  function kurangAntre(kunci) {
    return ubahAntrean(function (a) {
      return f3kv.set("antrean", a.filter(function (x) { return x.kunci !== kunci; }));
    });
  }

  /* Kumpulkan keadaan lokal terkini (mesin + CAD) ke butir; tandai kotor
     bila hash berubah dari terakhir tersinkron. Arsip/berkas hidup di butir. */
  function kumpulkanLokal() {
    return Promise.all([muatButir(), f2kv.semua(), cadSemua(), perangkat()])
      .then(function (r) {
        var butir = r[0], mesinKv = r[1], cadRows = r[2], dev = r[3];
        var janji = [], terlihat = {};
        Object.keys(mesinKv).forEach(function (k) {
          var pisah = k.indexOf(":");
          if (pisah < 0) return;
          var mesin = k.slice(0, pisah), kunciLokal = k.slice(pisah + 1);
          if (MESIN.indexOf(mesin) < 0) return;
          var kunci = kunciMesin(mesin, kunciLokal);
          terlihat[kunci] = true;
          var data = mesinKv[k] === undefined ? null : mesinKv[k];
          janji.push(hashData(data).then(function (h) {
            var b = butir[kunci];
            if (!b) {
              b = { kunci: kunci, jenis: "mesin", mesin: mesin, idLokal: kunciLokal,
                idServer: null, nama: namaMesin(mesin, kunciLokal, data), data: clone(data),
                versi: 0, baseVersi: 0, baseHash: null, hash: h, diubah: sekarang(),
                dihapus: null, perangkat: dev.nama, kotor: true, konflikDari: null };
              butir[kunci] = b; return simpanButir(b).then(function () { return tambahAntre(kunci); });
            }
            if (b.hash !== h) {
              b.data = clone(data); b.hash = h; b.diubah = sekarang();
              b.nama = namaMesin(mesin, kunciLokal, data);
              b.perangkat = dev.nama; b.dihapus = null;
              b.kotor = h !== b.baseHash;
              return simpanButir(b).then(function () {
                return b.kotor ? tambahAntre(kunci) : kurangAntre(kunci);
              });
            }
          }));
        });
        cadRows.forEach(function (rec) {
          if (!rec || !rec.id) return;
          var kunci = "cad:" + rec.id;
          terlihat[kunci] = true;
          var data = clone(rec.data || rec);
          if (data && typeof data === "object") delete data._f3;
          janji.push(hashData(data).then(function (h) {
            var b = butir[kunci];
            var dihapus = rec.deletedAt || (data && data.deletedAt) || null;
            if (!b) {
              b = { kunci: kunci, jenis: "cad", mesin: null, idLokal: rec.id,
                idServer: null, nama: rec.name || data.name || "Proyek CAD",
                data: data, versi: rec.version || 0, baseVersi: rec.baseVersion || 0,
                baseHash: null, hash: h, diubah: rec.updatedAt || sekarang(),
                dihapus: dihapus, perangkat: dev.nama, kotor: true, konflikDari: null };
              butir[kunci] = b; return simpanButir(b).then(function () { return tambahAntre(kunci); });
            }
            if (b.dihapus && !dihapus && b.kotor) return; /* tombstone menunggu kirim menang */
            if (b.hash !== h || b.dihapus !== dihapus) {
              b.data = data; b.hash = h; b.nama = rec.name || b.nama;
              b.diubah = rec.updatedAt || sekarang(); b.dihapus = dihapus;
              b.perangkat = dev.nama; b.kotor = h !== b.baseHash || !!dihapus !== !!b.baseDihapus;
              return simpanButir(b).then(function () {
                return b.kotor ? tambahAntre(kunci) : kurangAntre(kunci);
              });
            }
          }));
        });
        return Promise.all(janji).then(function () { return butir; });
      });
  }

  /* ---------- API + bucket ---------- */
  function sesi() {
    try { return typeof window.session === "function" ? window.session() : null; }
    catch (e) { return null; }
  }
  function userId() { var s = sesi(); return s && s.user ? s.user.id : null; }
  function api(path, opts) {
    if (typeof window.api !== "function")
      return Promise.reject(new Error("Sesi belum siap."));
    return window.api(path, opts || {});
  }
  function dasarSupabase() {
    return (typeof window.SUPABASE_URL === "string" && window.SUPABASE_URL) || "";
  }
  function kunciPublik() {
    try { return typeof window.pubkey === "function" ? window.pubkey() : ""; }
    catch (e) { return ""; }
  }
  function bucketUnggah(path, blob) {
    var s = sesi();
    if (!s || !s.access_token) return Promise.reject(new Error("Belum login."));
    return fetch(dasarSupabase() + "/storage/v1/object/apex-files/" +
      path.split("/").map(encodeURIComponent).join("/"), {
        method: "POST",
        headers: { apikey: kunciPublik(), Authorization: "Bearer " + s.access_token,
          "Content-Type": blob.type || "application/octet-stream", "x-upsert": "true" },
        body: blob
      }).then(function (r) {
        if (!r.ok) return r.text().then(function (t) {
          throw new Error("Unggah berkas gagal HTTP " + r.status + " " + t.slice(0, 120));
        });
      });
  }
  function bucketUnduh(path) {
    var s = sesi();
    if (!s || !s.access_token) return Promise.reject(new Error("Belum login."));
    return fetch(dasarSupabase() + "/storage/v1/object/apex-files/" +
      path.split("/").map(encodeURIComponent).join("/"), {
        headers: { apikey: kunciPublik(), Authorization: "Bearer " + s.access_token }
      }).then(function (r) {
        if (!r.ok) throw new Error("Unduh berkas gagal HTTP " + r.status);
        return r.blob();
      });
  }
  function bucketDaftar(prefix) {
    var s = sesi();
    if (!s || !s.access_token) return Promise.reject(new Error("Belum login."));
    return fetch(dasarSupabase() + "/storage/v1/object/list/apex-files", {
      method: "POST",
      headers: { apikey: kunciPublik(), Authorization: "Bearer " + s.access_token,
        "Content-Type": "application/json" },
      body: JSON.stringify({ prefix: prefix, limit: 200,
        sortBy: { column: "created_at", order: "desc" } })
    }).then(function (r) {
      if (!r.ok) throw new Error("Daftar berkas gagal HTTP " + r.status);
      return r.json();
    });
  }

  /* Bungkus data dengan penanda perangkat; buka lagi saat materialisasi. */
  function bungkus(b, dev) {
    var meta = { kunciLokal: b.idLokal, perangkat: dev.nama, perangkatId: dev.id,
      diubah: b.diubah, hash: b.hash };
    if (b.data && typeof b.data === "object" && !Array.isArray(b.data)) {
      var salin = clone(b.data); salin._f3 = meta; return salin;
    }
    return { __f3nilai: clone(b.data), _f3: meta };
  }
  function bukaBungkus(data) {
    if (!data || typeof data !== "object") return { data: data, meta: null };
    var meta = data._f3 || null;
    if ("__f3nilai" in data) return { data: data.__f3nilai, meta: meta };
    var salin = clone(data); delete salin._f3;
    return { data: salin, meta: meta };
  }
  function materialisasi(b) {
    if (b.jenis === "mesin") {
      var k = b.mesin + ":" + b.idLokal;
      return b.dihapus ? f2kv.del(k) : f2kv.set(k, b.data);
    }
    if (b.jenis === "cad") {
      var data = clone(b.data) || {};
      data.id = b.idLokal; data.name = b.nama;
      data.version = b.versi || data.version || 1;
      data.baseVersion = b.baseVersi || 0;
      data.updatedAt = b.diubah; data.deletedAt = b.dihapus || null;
      return cadPut({ id: b.idLokal, name: b.nama, version: data.version,
        baseVersion: data.baseVersion, updatedAt: b.diubah,
        deletedAt: b.dihapus || null, data: data });
    }
    return Promise.resolve(); /* arsip/berkas hidup di butir */
  }

  /* Snapshot versi lokal (mesin + cadangan CAD bila tabel versi gagal). */
  function simpanSnapshot(b) {
    return f3kv.semua().then(function (semua) {
      var kunciSnap = "snapshot:" + b.kunci;
      var daftar = Array.isArray(semua[kunciSnap]) ? semua[kunciSnap] : [];
      if (daftar.some(function (s) { return s.hash === b.hash && s.versi === b.versi; }))
        return;
      daftar.unshift({ versi: b.versi, hash: b.hash, diubah: b.diubah,
        perangkat: b.perangkat, data: clone(b.data) });
      return f3kv.set(kunciSnap, daftar.slice(0, MAKS_SNAPSHOT));
    });
  }
  function muatSnapshot(kunci) {
    return f3kv.semua().then(function (s) {
      var d = s["snapshot:" + kunci];
      return Array.isArray(d) ? d : [];
    });
  }

  /* ---------- dorong (push) ---------- */
  function tabelButir(b) {
    return b.jenis === "cad" ? "apex_cad_projects"
      : b.jenis === "mesin" ? "apex_machine_projects" : null;
  }
  function idServerUntuk(b) {
    if (b.idServer) return Promise.resolve(b.idServer);
    return sha256hex("apex-f3|" + (userId() || "") + "|" + b.kunci).then(uuidDariHash);
  }
  function siapkanDataServer(b, dev) {
    var terbungkus = bungkus(b, dev);
    var teks = JSON.stringify(terbungkus);
    if (new TextEncoder().encode(teks).length <= BATAS_BESAR)
      return Promise.resolve(terbungkus);
    /* Berkas besar: isi ke bucket, baris hanya rujukan. */
    return sha256hex(b.kunci).then(function (h) {
      var path = userId() + "/fase3/" + h.slice(0, 32) + ".json";
      return bucketUnggah(path, new Blob([teks], { type: "application/json" }))
        .then(function () {
          return { __f3file: path, __f3hash: b.hash, _f3: terbungkus._f3 };
        });
    });
  }
  function ambilDataServer(data) {
    if (data && typeof data === "object" && data.__f3file) {
      return bucketUnduh(data.__f3file).then(function (blob) { return blob.text(); })
        .then(function (teks) { return JSON.parse(teks); });
    }
    return Promise.resolve(data);
  }
  function buatSalinanKonflik(b, dev) {
    var salin = clone(b);
    salin.kunci = b.kunci + ":konflik-" + Date.now().toString(36);
    salin.idLokal = b.jenis === "mesin" ? b.idLokal + " (konflik " + dev.nama + ")"
      : b.jenis === "cad" ? "prj" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36)
      : b.idLokal + "-konflik-" + Date.now().toString(36);
    if (salin.jenis === "mesin") salin.kunci = kunciMesin(b.mesin, salin.idLokal);
    if (salin.jenis === "cad") {
      salin.kunci = "cad:" + salin.idLokal;
      if (salin.data && typeof salin.data === "object") {
        salin.data.id = salin.idLokal;
        salin.data.name = b.nama + " (konflik " + dev.nama + ")";
      }
    }
    salin.nama = b.nama + " (konflik " + dev.nama + " " +
      new Date().toLocaleDateString("id-ID") + ")";
    salin.idServer = null; salin.versi = 0; salin.baseVersi = 0;
    salin.baseHash = null; salin.baseDihapus = null;
    salin.kotor = true; salin.konflikDari = b.kunci; salin.diubah = sekarang();
    return hashData(salin.data).then(function (h) {
      salin.hash = h;
      return simpanButir(salin).then(function () { return materialisasi(salin); })
        .then(function () { return tambahAntre(salin.kunci); })
        .then(function () { return salin; });
    });
  }
  function terapkanServer(b, row, dev) {
    return ambilDataServer(row.data).then(function (dataServer) {
      var dibuka = bukaBungkus(dataServer);
      b.data = dibuka.data; b.nama = row.name || b.nama;
      b.versi = row.version || b.versi; b.baseVersi = row.version || 0;
      b.diubah = row.updated_at || sekarang();
      b.dihapus = row.deleted_at || null; b.baseDihapus = b.dihapus;
      b.perangkat = row.device_id || (dibuka.meta && dibuka.meta.perangkat) || b.perangkat;
      b.idServer = row.id; b.kotor = false;
      return hashData(b.data).then(function (h) {
        b.hash = h; b.baseHash = h;
        return simpanButir(b).then(function () { return materialisasi(b); })
          .then(function () { return simpanSnapshot(b); })
          .then(function () { return kurangAntre(b.kunci); })
          .then(function () { return b; });
      });
    });
  }
  function dorongButir(b) {
    if (b.jenis === "arsip") return dorongArsip(b);
    if (b.jenis === "berkas") { b.kotor = false; return simpanButir(b)
      .then(function () { return kurangAntre(b.kunci); }).then(function () { return "ok"; }); }
    var tabel = tabelButir(b);
    return perangkat().then(function (dev) {
      return idServerUntuk(b).then(function (idServer) {
        b.idServer = idServer;
        return api("/rest/v1/" + tabel + "?select=id,version,updated_at,deleted_at,data" +
          "&id=eq." + encodeURIComponent(idServer) + "&limit=1")
          .then(function (rows) {
            var row = Array.isArray(rows) ? rows[0] : null;
            return siapkanDataServer(b, dev).then(function (dataServer) {
              var isi = { id: idServer, name: b.nama, data: dataServer,
                deleted_at: b.dihapus || null, updated_at: sekarang(),
                device_id: String(dev.nama).slice(0, 128) };
              if (b.jenis === "mesin") isi.mesin = b.mesin;
              if (!row) {
                isi.version = 1;
                return api("/rest/v1/" + tabel, { method: "POST",
                  prefer: "return=representation", body: isi })
                  .then(function (r) { return { hasil: "ok", row: Array.isArray(r) ? r[0] : r }; });
              }
              var hashServer = row.data && row.data._f3 && row.data._f3.hash;
              var serverBerubah = row.version !== (b.baseVersi || 0) &&
                hashServer !== b.baseHash && hashServer !== b.hash;
              if (serverBerubah) {
                /* Konflik: lokal jadi salinan, server jadi utama. */
                return buatSalinanKonflik(b, dev).then(function (salin) {
                  return terapkanServer(b, row, dev)
                    .then(function () { return { hasil: "konflik", salinan: salin }; });
                });
              }
              isi.version = (row.version || 0) + 1;
              /* PATCH bersyarat versi: kalah balapan = 0 baris = konflik. */
              return api("/rest/v1/" + tabel + "?id=eq." + encodeURIComponent(idServer) +
                "&version=eq." + (row.version || 0), { method: "PATCH",
                prefer: "return=representation", body: isi })
                .then(function (r) {
                  if (Array.isArray(r) && r.length) return { hasil: "ok", row: r[0] };
                  return api("/rest/v1/" + tabel + "?select=*&id=eq." +
                    encodeURIComponent(idServer) + "&limit=1")
                    .then(function (rows2) {
                      var row2 = Array.isArray(rows2) ? rows2[0] : null;
                      if (!row2) throw new Error("Baris server hilang saat sinkron.");
                      return buatSalinanKonflik(b, dev).then(function (salin) {
                        return terapkanServer(b, row2, dev)
                          .then(function () { return { hasil: "konflik", salinan: salin }; });
                      });
                    });
                });
            });
          })
          .then(function (r) {
            if (r.hasil !== "ok") return r.hasil;
            b.versi = r.row.version || b.versi + 1;
            b.baseVersi = b.versi; b.baseHash = b.hash;
            b.baseDihapus = b.dihapus; b.kotor = false;
            return simpanButir(b).then(function () { return simpanSnapshot(b); })
              .then(function () {
                /* Riwayat versi di server (best-effort). */
                var tabelVersi = b.jenis === "cad" ? "apex_cad_versions"
                  : "apex_machine_versions";
                return api("/rest/v1/" + tabelVersi, { method: "POST",
                  prefer: "resolution=ignore-duplicates",
                  body: { project_id: b.idServer, version: b.versi,
                    data: bungkus(b, dev),
                    device_id: String(dev.nama).slice(0, 128) } })
                  .catch(function () {});
              })
              .then(function () { return kurangAntre(b.kunci); })
              .then(function () { return "ok"; });
          });
      });
    });
  }
  function dorongArsip(b) {
    if (b.idServer) { /* arsip server tidak ditimpa; tombstone lokal saja */
      b.kotor = false;
      return simpanButir(b).then(function () { return kurangAntre(b.kunci); })
        .then(function () { return "ok"; });
    }
    return api("/rest/v1/apex_archives", { method: "POST",
      prefer: "return=representation",
      body: { title: b.data.title || b.nama, conclusion: b.data.conclusion || null,
        decision: b.data.decision || null } })
      .then(function (rows) {
        var row = Array.isArray(rows) ? rows[0] : rows;
        if (row && row.id) b.idServer = row.id;
        b.kotor = false; b.baseHash = b.hash;
        return simpanButir(b).then(function () { return kurangAntre(b.kunci); })
          .then(function () { return "ok"; });
      });
  }

  /* ---------- tarik (pull) ---------- */
  function tarikTabel(tabel, jenis, butir, dev, laporan) {
    var kolom = jenis === "mesin"
      ? "id,mesin,name,version,updated_at,deleted_at,device_id"
      : "id,name,version,updated_at,deleted_at,device_id";
    return api("/rest/v1/" + tabel + "?select=" + kolom +
      "&order=updated_at.desc&limit=500").then(function (rows) {
      var janji = Promise.resolve();
      (Array.isArray(rows) ? rows : []).forEach(function (row) {
        janji = janji.then(function () {
          var ada = Object.keys(butir).map(function (k) { return butir[k]; })
            .filter(function (b) { return b.jenis === jenis && b.idServer === row.id; })[0];
          if (ada && ada.baseVersi === row.version && !ada.kotor) return;
          if (ada && ada.baseVersi === row.version && ada.kotor) return; /* dorong yang urus */
          return api("/rest/v1/" + tabel + "?select=*&id=eq." +
            encodeURIComponent(row.id) + "&limit=1").then(function (penuh) {
            var rowPenuh = Array.isArray(penuh) ? penuh[0] : null;
            if (!rowPenuh) return;
            if (!ada) {
              return ambilDataServer(rowPenuh.data).then(function (ds) {
                var dibuka = bukaBungkus(ds);
                var idLokal = (dibuka.meta && dibuka.meta.kunciLokal) ||
                  (jenis === "cad" ? "prj" + row.id.replace(/-/g, "").slice(0, 12)
                    : "f3:" + row.id);
                var kunci = jenis === "mesin" ? kunciMesin(rowPenuh.mesin || "design", idLokal)
                  : "cad:" + idLokal;
                if (butir[kunci] && butir[kunci].idServer !== row.id) {
                  /* Kunci lokal sama tapi butir lain: beri kunci cermin. */
                  idLokal = "f3:" + row.id;
                  kunci = jenis === "mesin" ? kunciMesin(rowPenuh.mesin || "design", idLokal)
                    : "cad:" + idLokal;
                }
                ada = { kunci: kunci, jenis: jenis, mesin: rowPenuh.mesin || null,
                  idLokal: idLokal, idServer: row.id, nama: rowPenuh.name || kunci,
                  data: null, versi: 0, baseVersi: 0, baseHash: null, hash: null,
                  diubah: sekarang(), dihapus: null, perangkat: dev.nama,
                  kotor: false, konflikDari: null };
                butir[kunci] = ada;
                laporan.baru++;
                return terapkanServer(ada, rowPenuh, dev);
              });
            }
            if (ada.kotor && ada.hash !== ada.baseHash) {
              /* Berubah di dua perangkat: salinan lokal + server utama. */
              laporan.konflik++;
              return buatSalinanKonflik(ada, dev).then(function () {
                return terapkanServer(ada, rowPenuh, dev);
              });
            }
            laporan.diperbarui++;
            return terapkanServer(ada, rowPenuh, dev);
          });
        });
      });
      return janji;
    });
  }
  function tarikArsip(butir, dev, laporan) {
    return api("/rest/v1/apex_archives?select=id,title,conclusion,decision,created_at" +
      "&order=created_at.desc&limit=500").then(function (rows) {
      var janji = Promise.resolve();
      (Array.isArray(rows) ? rows : []).forEach(function (row) {
        janji = janji.then(function () {
          var kunci = "arsip:" + row.id;
          var data = { title: row.title, conclusion: row.conclusion,
            decision: row.decision };
          return hashData(data).then(function (h) {
            var b = butir[kunci];
            if (!b) {
              b = { kunci: kunci, jenis: "arsip", mesin: null, idLokal: String(row.id),
                idServer: row.id, nama: row.title || "Arsip", data: data,
                versi: 1, baseVersi: 1, baseHash: h, hash: h,
                diubah: row.created_at || sekarang(), dihapus: null,
                perangkat: "-", kotor: false, konflikDari: null };
              butir[kunci] = b; laporan.baru++;
              return simpanButir(b);
            }
            if (b.hash !== h && !b.kotor) {
              b.data = data; b.hash = h; b.baseHash = h; b.nama = row.title || b.nama;
              laporan.diperbarui++;
              return simpanButir(b);
            }
          });
        });
      });
      return janji;
    }).catch(function () { /* arsip gagal tidak menggagalkan sinkron proyek */ });
  }
  function tarikBerkas(butir, dev, laporan) {
    var uid = userId();
    if (!uid) return Promise.resolve();
    return bucketDaftar(uid + "/fase3-berkas/").then(function (rows) {
      var janji = Promise.resolve();
      (Array.isArray(rows) ? rows : []).forEach(function (row) {
        if (!row || !row.name || row.id === null) return;
        var kunci = "berkas:" + row.name;
        if (butir[kunci]) return;
        var b = { kunci: kunci, jenis: "berkas", mesin: null, idLokal: row.name,
          idServer: uid + "/fase3-berkas/" + row.name, nama: row.name,
          data: { path: uid + "/fase3-berkas/" + row.name,
            ukuran: row.metadata && row.metadata.size },
          versi: 1, baseVersi: 1, baseHash: null, hash: null,
          diubah: row.created_at || sekarang(), dihapus: null,
          perangkat: "-", kotor: false, konflikDari: null };
        butir[kunci] = b; laporan.baru++;
        janji = janji.then(function () { return simpanButir(b); });
      });
      return janji;
    }).catch(function () {});
  }

  /* ---------- orkestrasi sinkron ---------- */
  var keadaan = { jalan: false, terakhir: null, pesan: "Belum sinkron di sesi ini.",
    galat: false, antrean: 0, konflik: 0 };
  function kabari() {
    var el = $("f3Status");
    if (el) {
      el.textContent = keadaan.pesan;
      el.className = keadaan.galat ? "err small" : "ok small";
    }
    var a = $("f3Antrean");
    if (a) a.textContent = keadaan.antrean ? keadaan.antrean + " menunggu terkirim" : "antrean kosong";
    var t = $("f3Terakhir");
    if (t) t.textContent = keadaan.terakhir ? formatWaktu(keadaan.terakhir) : "-";
    var n = $("f3Net");
    if (n) n.textContent = navigator.onLine ? "online" : "offline";
  }
  function segarkanAntrean() {
    return muatAntrean().then(function (a) { keadaan.antrean = a.length; kabari(); });
  }
  function sinkronSekarang() {
    if (keadaan.jalan) return Promise.resolve(keadaan);
    if (!userId()) {
      keadaan.pesan = "Belum login — perubahan aman di antrean perangkat ini.";
      keadaan.galat = true; kabari();
      return kumpulkanLokal().then(segarkanAntrean).then(function () { return keadaan; });
    }
    keadaan.jalan = true; keadaan.galat = false;
    keadaan.pesan = "Menyinkron…"; kabari();
    var laporan = { terkirim: 0, baru: 0, diperbarui: 0, konflik: 0, gagal: 0 };
    return kumpulkanLokal().then(function (butir) {
      return muatAntrean().then(function (antrean) {
        var kunciOps = {};
        antrean.forEach(function (op) { kunciOps[op.kunci] = true; });
        Object.keys(butir).forEach(function (k) {
          if (butir[k].kotor) kunciOps[k] = true;
        });
        var janji = Promise.resolve();
        Object.keys(kunciOps).forEach(function (kunci) {
          janji = janji.then(function () {
            var b = butir[kunci];
            if (!b || !b.kotor) return kurangAntre(kunci);
            return dorongButir(b).then(function (hasil) {
              if (hasil === "konflik") laporan.konflik++;
              else laporan.terkirim++;
            }).catch(function () { laporan.gagal++; });
          });
        });
        return janji.then(function () { return butir; });
      });
    }).then(function () {
      return Promise.all([muatButir(), perangkat()]).then(function (r) {
        var butir = r[0], dev = r[1];
        return tarikTabel("apex_machine_projects", "mesin", butir, dev, laporan)
          .then(function () { return tarikTabel("apex_cad_projects", "cad", butir, dev, laporan); })
          .then(function () { return tarikArsip(butir, dev, laporan); })
          .then(function () { return tarikBerkas(butir, dev, laporan); });
      });
    }).then(function () {
      /* Salinan konflik yang lahir saat tarik ikut didorong. */
      return muatButir().then(function (butir) {
        return muatAntrean().then(function (antrean) {
          var janji = Promise.resolve();
          antrean.forEach(function (op) {
            janji = janji.then(function () {
              var b = butir[op.kunci];
              if (!b || !b.kotor) return kurangAntre(op.kunci);
              return dorongButir(b).then(function () { laporan.terkirim++; })
                .catch(function () { laporan.gagal++; });
            });
          });
          return janji;
        });
      });
    }).then(function () {
      keadaan.terakhir = sekarang();
      keadaan.konflik = laporan.konflik;
      keadaan.pesan = "Tersinkron ✓ terkirim " + laporan.terkirim +
        ", masuk " + (laporan.baru + laporan.diperbarui) +
        (laporan.konflik ? ", ⚠ konflik " + laporan.konflik + " (salinan aman dibuat)" : "") +
        (laporan.gagal ? ", gagal " + laporan.gagal + " (tetap di antrean)" : "") + ".";
      keadaan.galat = laporan.gagal > 0;
    }).catch(function (e) {
      keadaan.pesan = "Sinkron gagal: " + e.message + " — antrean lokal aman.";
      keadaan.galat = true;
    }).then(function () {
      keadaan.jalan = false;
      return segarkanAntrean().then(function () {
        kabari();
        if (typeof renderDaftar === "function") renderDaftar();
        return keadaan;
      });
    });
  }

  /* ---------- riwayat versi ---------- */
  function daftarVersi(b) {
    return muatSnapshot(b.kunci).then(function (lokal) {
      var hasil = lokal.map(function (s) {
        return { versi: s.versi, diubah: s.diubah, perangkat: s.perangkat,
          data: s.data, sumber: "perangkat ini" };
      });
      if ((b.jenis !== "cad" && b.jenis !== "mesin") || !b.idServer || !userId())
        return hasil;
      var tabelVersi = b.jenis === "cad" ? "apex_cad_versions" : "apex_machine_versions";
      return api("/rest/v1/" + tabelVersi + "?select=version,data,created_at,device_id" +
        "&project_id=eq." + encodeURIComponent(b.idServer) +
        "&order=version.desc&limit=50").then(function (rows) {
        (Array.isArray(rows) ? rows : []).forEach(function (row) {
          if (hasil.some(function (h) { return h.versi === row.version; })) return;
          var dibuka = bukaBungkus(row.data);
          hasil.push({ versi: row.version, diubah: row.created_at,
            perangkat: row.device_id || (dibuka.meta && dibuka.meta.perangkat) || "-",
            data: dibuka.data, sumber: "server" });
        });
        return hasil.sort(function (x, y) { return y.versi - x.versi; });
      }).catch(function () { return hasil; });
    });
  }
  function pulihkanVersi(b, versi) {
    return simpanSnapshot(b).then(function () {
      b.data = clone(versi.data);
      if (b.jenis === "cad" && b.data && typeof b.data === "object") {
        b.data.id = b.idLokal; b.nama = b.data.name || b.nama;
      }
      b.diubah = sekarang(); b.dihapus = null; b.kotor = true;
      return perangkat().then(function (dev) {
        b.perangkat = dev.nama;
        return hashData(b.data).then(function (h) {
          b.hash = h;
          return simpanButir(b).then(function () { return materialisasi(b); })
            .then(function () { return tambahAntre(b.kunci); })
            .then(function () { return b; });
        });
      });
    });
  }
  function bandingVersi(b, versi) {
    var kini = ringkasData(b.data), lama = ringkasData(versi.data);
    return { kini: kini, lama: lama,
      selisihUkuran: kini.ukuran - lama.ukuran,
      selisihEntitas: kini.entitas - lama.entitas };
  }

  /* ---------- berbagi tautan bertoken ---------- */
  /* Kontrak DB Fase 3 (db/MIGRASI-FASE3.sql): token 32 byte dibuat server
     lewat RPC apex_share_create dan dikembalikan sekali; database hanya
     menyimpan hash SHA-256-nya di apex_shares. Publik membaca lewat RPC
     apex_share_read(p_token) tanpa login; token salah/kedaluwarsa/dicabut
     semuanya NULL. Kedaluwarsa wajib, 0..90 hari. */
  function buatTautan(b, hari) {
    if (!b.idServer)
      return Promise.reject(new Error("Sinkronkan dulu proyek ini, baru bisa dibagikan."));
    var h = Math.min(90, Math.max(1, Number(hari) || 7));
    var kedaluwarsa = new Date(Date.now() + h * 86400000).toISOString();
    return api("/rest/v1/rpc/apex_share_create", { method: "POST",
      body: { p_sumber_jenis: b.jenis, p_sumber_id: b.idServer,
        p_expires_at: kedaluwarsa, p_judul: String(b.nama).slice(0, 200) } })
      .then(function (r) {
        var d = Array.isArray(r) ? r[0] : r;
        if (!d || !d.token) throw new Error("Server tidak mengembalikan token.");
        return { tautan: location.origin + location.pathname + "?share=" + d.token,
          baris: d, kedaluwarsa: d.expires_at || kedaluwarsa };
      });
  }
  function daftarTautan() {
    return api("/rest/v1/apex_shares?select=id,sumber_jenis,sumber_id,judul," +
      "expires_at,revoked_at,view_count,created_at&order=created_at.desc&limit=100");
  }
  function cabutTautan(id) {
    return api("/rest/v1/apex_shares?id=eq." + encodeURIComponent(id),
      { method: "PATCH", prefer: "return=representation",
        body: { revoked_at: sekarang() } });
  }
  function ambilBagian(token) {
    return api("/rest/v1/rpc/apex_share_read", { method: "POST",
      body: { p_token: token } });
  }
  function tampilBagian(token) {
    var lapis = document.createElement("div");
    lapis.id = "f3Share";
    lapis.style.cssText = "position:fixed;inset:0;z-index:9999;overflow:auto;" +
      "background:var(--bg,#0b1020);color:var(--tx,#e8ecf8);padding:1rem";
    lapis.innerHTML = '<div class="card" style="max-width:760px;margin:2rem auto">' +
      "<h2>📎 Isi dibagikan</h2><p class=\"small muted\">Memuat…</p></div>";
    document.body.appendChild(lapis);
    function isi(html) {
      lapis.innerHTML = '<div class="card" style="max-width:760px;margin:2rem auto">' +
        html + '<p style="margin-top:1rem"><a class="btn ghost small" href="' +
        esc(location.pathname) + '">Buka APEX NEXUS</a></p></div>';
    }
    ambilBagian(token).then(function (r) {
      var d = Array.isArray(r) ? r[0] : r;
      if (!d || !d.ok || !d.isi) {
        isi("<h2>Tautan tidak berlaku</h2><p class=\"small muted\">" +
          "Tautan sudah kedaluwarsa, dicabut, atau tidak dikenal.</p>");
        return;
      }
      var isiSumber = d.isi;
      var dibuka = d.jenis === "arsip" ? { data: isiSumber }
        : bukaBungkus(isiSumber.data);
      var berkasBesar = dibuka.data && dibuka.data.__f3file;
      var ringkas = ringkasData(dibuka.data);
      var teksJson = JSON.stringify(dibuka.data, null, 1);
      isi("<h2>📎 " + esc(d.judul) + "</h2>" +
        '<p class="small muted">' + esc(d.jenis === "cad" ? "Proyek APEX CAD"
          : d.jenis === "arsip" ? "Arsip" : "Proyek " + (isiSumber.mesin || "mesin")) +
        " · diubah " + esc(formatWaktu(isiSumber.updated_at || isiSumber.created_at)) +
        (d.expires_at ? " · tautan kedaluwarsa " + esc(formatWaktu(d.expires_at)) : "") +
        "</p><p class=\"small\">Ukuran " + formatUkuran(ringkas.ukuran) +
        " · " + ringkas.entitas + " entitas/bagian. Hanya isi ini yang dibagikan; " +
        "tanpa login tidak ada akses ke data lain.</p>" +
        (berkasBesar ? '<p class="err small">Isi proyek ini berkas besar di ' +
          "penyimpanan pemilik; tautan publik hanya menampilkan rujukannya. " +
          "Minta pemilik membagikan ekspor berkasnya.</p>" : "") +
        '<button class="btn small" id="f3ShareUnduh" type="button">⬇ Unduh JSON</button>' +
        '<details style="margin-top:.8rem"><summary class="small">Lihat isi</summary>' +
        '<pre class="small" style="white-space:pre-wrap;word-break:break-word;' +
        'max-height:50vh;overflow:auto">' + esc(teksJson.slice(0, 20000)) + "</pre></details>");
      var btn = $("f3ShareUnduh");
      if (btn) btn.addEventListener("click", function () {
        unduh(new Blob([teksJson], { type: "application/json" }),
          String(d.judul).replace(/[^\w\- ]+/g, "") + ".json");
      });
    }).catch(function (e) {
      isi("<h2>Tautan belum bisa dibuka</h2><p class=\"err small\">" +
        esc(e.message) + "</p><p class=\"small muted\">Periksa internet, lalu muat ulang.</p>");
    });
  }

  /* ---------- cadangan satu tombol ---------- */
  function unduh(blob, nama) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = nama;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }
  function buatCadangan(daftarButir, dev) {
    return {
      format: "apex-nexus-cadangan", versi: 1, dibuat: sekarang(),
      perangkat: dev ? dev.nama : "-",
      butir: daftarButir.map(function (b) {
        return { kunci: b.kunci, jenis: b.jenis, mesin: b.mesin,
          idLokal: b.idLokal, idServer: b.idServer, nama: b.nama,
          data: clone(b.data), versi: b.versi, diubah: b.diubah,
          dihapus: b.dihapus, perangkat: b.perangkat, hash: b.hash };
      })
    };
  }
  function cadanganZip(cadangan) {
    var berkas = [{ name: "cadangan.json", data: JSON.stringify(cadangan, null, 1) },
      { name: "BACA-DULU.txt", data: "Cadangan APEX NEXUS " + cadangan.dibuat +
        "\nPulihkan lewat menu Sinkron > Impor cadangan.\n" +
        "Isi: proyek mesin, proyek APEX CAD, arsip, daftar berkas besar.\n" }];
    cadangan.butir.forEach(function (b, i) {
      var aman = b.kunci.replace(/[^\w\-]+/g, "_").slice(0, 80);
      berkas.push({ name: "proyek/" + String(i).padStart(3, "0") + "-" + aman + ".json",
        data: JSON.stringify(b, null, 1) });
    });
    return zipBytes(berkas);
  }
  function bacaCadangan(bytes) {
    var teks = new TextDecoder().decode(bytes.slice(0, 64)).trim();
    if (teks.charAt(0) === "{") {
      return Promise.resolve().then(function () {
        return validasiCadangan(JSON.parse(new TextDecoder().decode(bytes)));
      });
    }
    return zipBaca(bytes).then(function (berkas) {
      var utama = berkas.filter(function (f) { return f.name === "cadangan.json"; })[0];
      if (!utama) throw new Error("ZIP tidak berisi cadangan.json.");
      return validasiCadangan(JSON.parse(new TextDecoder().decode(utama.data)));
    });
  }
  function validasiCadangan(obj) {
    if (!obj || obj.format !== "apex-nexus-cadangan" || !Array.isArray(obj.butir))
      throw new Error("Berkas bukan cadangan APEX NEXUS.");
    obj.butir.forEach(function (b) {
      if (!b || typeof b.kunci !== "string" ||
          ["mesin", "cad", "arsip", "berkas"].indexOf(b.jenis) < 0)
        throw new Error("Isi cadangan tidak dikenal: " + (b && b.kunci));
    });
    return obj;
  }
  /* Gabung murni: yang lebih baru menang; tombstone dihormati; timpa=true
     memaksa isi cadangan. Kembalikan butir hasil + hitungan. */
  function gabungCadangan(lokal, masuk, timpa) {
    var hasil = {}, diterapkan = 0, dilewati = 0;
    lokal.forEach(function (b) { hasil[b.kunci] = b; });
    masuk.forEach(function (m) {
      var ada = hasil[m.kunci];
      if (!ada) {
        hasil[m.kunci] = Object.assign({}, m, { baseVersi: 0, baseHash: null,
          kotor: true, konflikDari: null });
        diterapkan++;
      } else if (ada.hash === m.hash && !!ada.dihapus === !!m.dihapus) {
        dilewati++;
      } else if (timpa || String(m.diubah || "") > String(ada.diubah || "")) {
        hasil[m.kunci] = Object.assign({}, ada, m, {
          idServer: ada.idServer || m.idServer, kotor: true });
        diterapkan++;
      } else dilewati++;
    });
    return { butir: Object.keys(hasil).map(function (k) { return hasil[k]; }),
      diterapkan: diterapkan, dilewati: dilewati };
  }
  function eksporCadangan(format) {
    return Promise.all([kumpulkanLokal(), perangkat()]).then(function (r) {
      var daftar = Object.keys(r[0]).map(function (k) { return r[0][k]; });
      var cadangan = buatCadangan(daftar, r[1]);
      var stempel = sekarang().slice(0, 10);
      if (format === "zip")
        unduh(new Blob([cadanganZip(cadangan)], { type: "application/zip" }),
          "apex-nexus-cadangan-" + stempel + ".zip");
      else
        unduh(new Blob([JSON.stringify(cadangan, null, 1)],
          { type: "application/json" }), "apex-nexus-cadangan-" + stempel + ".json");
      return cadangan.butir.length;
    });
  }
  function imporCadangan(bytes, timpa) {
    return bacaCadangan(bytes).then(function (cadangan) {
      return kumpulkanLokal().then(function (butir) {
        var lokal = Object.keys(butir).map(function (k) { return butir[k]; });
        var gabung = gabungCadangan(lokal, cadangan.butir, timpa);
        var janji = Promise.resolve();
        gabung.butir.forEach(function (b) {
          janji = janji.then(function () {
            return hashData(b.data).then(function (h) {
              b.hash = h;
              return simpanButir(b).then(function () { return materialisasi(b); })
                .then(function () { return b.kotor ? tambahAntre(b.kunci) : null; });
            });
          });
        });
        return janji.then(function () { return gabung; });
      });
    });
  }

  /* ---------- UI ---------- */
  var butirCache = {};
  function labelJenis(b) {
    return b.jenis === "cad" ? "APEX CAD" : b.jenis === "arsip" ? "Arsip"
      : b.jenis === "berkas" ? "Berkas besar" : "Mesin " + b.mesin;
  }
  function renderDaftar() {
    var host = $("f3Daftar");
    if (!host) return Promise.resolve();
    return kumpulkanLokal().then(function (butir) {
      butirCache = butir;
      var saring = ($("f3Saring") || {}).value || "semua";
      var daftar = Object.keys(butir).map(function (k) { return butir[k]; })
        .filter(function (b) { return saring === "semua" || b.jenis === saring; })
        .sort(function (x, y) { return String(y.diubah).localeCompare(String(x.diubah)); });
      if (!daftar.length) {
        host.innerHTML = '<p class="small muted">Belum ada proyek. Buat di mesin/APEX CAD, lalu sinkron.</p>';
        return;
      }
      host.innerHTML = daftar.map(function (b) {
        var lencana = b.dihapus ? ' <span class="err small">🗑 dihapus (bisa dipulihkan)</span>'
          : b.kotor ? ' <span class="small">⏳ belum terkirim</span>'
          : ' <span class="ok small">✓ tersinkron</span>';
        if (b.konflikDari) lencana += ' <span class="err small">⚠ salinan konflik</span>';
        return '<div class="card" style="margin:.45rem 0;padding:.6rem .8rem">' +
          "<b>" + esc(b.nama) + "</b>" + lencana +
          '<div class="small muted">' + esc(labelJenis(b)) + " · v" + (b.versi || 0) +
          " · " + esc(formatWaktu(b.diubah)) + " · dari " + esc(b.perangkat || "-") +
          " · " + formatUkuran(ringkasData(b.data).ukuran) + "</div>" +
          '<div style="display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.45rem">' +
          '<button class="btn ghost small" type="button" data-f3="versi" data-k="' +
            esc(b.kunci) + '">🕘 Versi</button>' +
          (b.jenis !== "berkas" && !b.dihapus
            ? '<button class="btn ghost small" type="button" data-f3="bagikan" data-k="' +
              esc(b.kunci) + '">🔗 Bagikan</button>' : "") +
          (b.jenis === "berkas" && b.idServer
            ? '<button class="btn ghost small" type="button" data-f3="unduhberkas" data-k="' +
              esc(b.kunci) + '">⬇ Unduh</button>' : "") +
          (b.dihapus
            ? '<button class="btn ghost small" type="button" data-f3="pulihkan" data-k="' +
              esc(b.kunci) + '">↩ Pulihkan</button>'
            : '<button class="btn ghost small" type="button" data-f3="hapus" data-k="' +
              esc(b.kunci) + '">🗑 Hapus</button>') +
          "</div></div>";
      }).join("");
    }).catch(function (e) {
      host.innerHTML = '<p class="err small">' + esc(e.message) + "</p>";
    });
  }
  function renderVersi(b) {
    var host = $("f3Versi");
    if (!host) return;
    host.innerHTML = '<p class="small muted">Memuat versi ' + esc(b.nama) + "…</p>";
    daftarVersi(b).then(function (daftar) {
      if (!daftar.length) {
        host.innerHTML = '<p class="small muted">Belum ada riwayat versi untuk ' +
          esc(b.nama) + ". Versi tercatat tiap sinkron berhasil.</p>";
        return;
      }
      host.innerHTML = "<h4>🕘 Versi: " + esc(b.nama) + "</h4>" + daftar.map(function (v, i) {
        var banding = bandingVersi(b, v);
        return '<div class="small" style="margin:.35rem 0">v' + v.versi + " · " +
          esc(formatWaktu(v.diubah)) + " · " + esc(v.perangkat || "-") +
          " · " + formatUkuran(banding.lama.ukuran) + " · " + banding.lama.entitas +
          " entitas · " + esc(v.sumber) +
          ' <span class="muted">(kini ' + (banding.selisihUkuran >= 0 ? "+" : "") +
          formatUkuran(Math.abs(banding.selisihUkuran)) + ", " +
          (banding.selisihEntitas >= 0 ? "+" : "") + banding.selisihEntitas +
          ' entitas)</span> <button class="btn ghost small" type="button" ' +
          'data-f3versi="' + i + '">Pulihkan versi ini</button></div>';
      }).join("");
      host.querySelectorAll("[data-f3versi]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var v = daftar[Number(btn.dataset.f3versi)];
          if (!window.confirm("Pulihkan " + b.nama + " ke v" + v.versi +
              "? Keadaan kini disimpan dulu sebagai versi.")) return;
          pulihkanVersi(b, v).then(function () {
            keadaan.pesan = "Dipulihkan ke v" + v.versi + " — akan terkirim saat sinkron.";
            kabari(); renderDaftar(); renderVersi(b);
          });
        });
      });
    });
  }
  function renderTautan() {
    var host = $("f3Tautan");
    if (!host) return;
    if (!userId()) { host.innerHTML = '<p class="small muted">Login untuk melihat tautan.</p>'; return; }
    daftarTautan().then(function (rows) {
      var daftar = Array.isArray(rows) ? rows : [];
      if (!daftar.length) {
        host.innerHTML = '<p class="small muted">Belum ada tautan berbagi.</p>';
        return;
      }
      host.innerHTML = daftar.map(function (r) {
        var status = r.revoked_at ? '<span class="err small">dicabut</span>'
          : r.expires_at && new Date(r.expires_at) < new Date()
            ? '<span class="err small">kedaluwarsa</span>'
            : '<span class="ok small">aktif</span>';
        return '<div class="small" style="margin:.35rem 0">🔗 <b>' + esc(r.judul) +
          "</b> · " + esc(r.sumber_jenis) + " · " + status +
          " · dilihat " + (r.view_count || 0) + "×" +
          (r.expires_at ? " · sampai " + esc(formatWaktu(r.expires_at)) : "") +
          (!r.revoked_at ? ' <button class="btn ghost small" type="button" data-f3cabut="' +
            esc(r.id) + '">Cabut</button>' : "") + "</div>";
      }).join("");
      host.querySelectorAll("[data-f3cabut]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          cabutTautan(btn.dataset.f3cabut).then(renderTautan)
            .catch(function (e) { keadaan.pesan = e.message; keadaan.galat = true; kabari(); });
        });
      });
    }).catch(function (e) {
      host.innerHTML = '<p class="err small">Daftar tautan belum bisa dimuat: ' +
        esc(e.message) + "</p>";
    });
  }
  function aksiDaftar(ev) {
    var btn = ev.target.closest ? ev.target.closest("[data-f3]") : null;
    if (!btn) return;
    var b = butirCache[btn.dataset.k];
    if (!b) return;
    var aksi = btn.dataset.f3;
    if (aksi === "versi") renderVersi(b);
    else if (aksi === "bagikan") {
      var hari = Number(($("f3Kedaluwarsa") || {}).value || 7);
      buatTautan(b, hari).then(function (r) {
        var host = $("f3HasilTautan");
        if (host) host.innerHTML = '<p class="small">Tautan (tampil sekali, simpan sekarang):</p>' +
          '<input readonly style="width:100%" value="' + esc(r.tautan) + '" ' +
          'onclick="this.select()"><p class="small muted">' +
          "Kedaluwarsa " + esc(formatWaktu(r.kedaluwarsa)) + ". " +
          "Siapa pun pemegang tautan hanya melihat isi ini, tanpa login.</p>";
        renderTautan();
      }).catch(function (e) {
        keadaan.pesan = "Bagikan gagal: " + e.message; keadaan.galat = true; kabari();
      });
    } else if (aksi === "hapus") {
      if (!window.confirm("Hapus lunak \"" + b.nama + "\"? Bisa dipulihkan dari daftar ini.")) return;
      b.dihapus = sekarang(); b.diubah = sekarang(); b.kotor = true;
      simpanButir(b).then(function () { return materialisasi(b); })
        .then(function () { return tambahAntre(b.kunci); })
        .then(function () { renderDaftar(); segarkanAntrean(); });
    } else if (aksi === "pulihkan") {
      b.dihapus = null; b.diubah = sekarang(); b.kotor = true;
      simpanButir(b).then(function () { return materialisasi(b); })
        .then(function () { return tambahAntre(b.kunci); })
        .then(function () { renderDaftar(); segarkanAntrean(); });
    } else if (aksi === "unduhberkas") {
      bucketUnduh(b.idServer).then(function (blob) { unduh(blob, b.nama); })
        .catch(function (e) { keadaan.pesan = e.message; keadaan.galat = true; kabari(); });
    }
  }
  function bangunPanel() {
    var view = $("view-sinkron");
    if (!view || $("f3Panel")) return;
    view.innerHTML =
      '<div class="card" id="f3Panel"><h3 style="margin-top:0">🔄 Sinkron &amp; Cadangan</h3>' +
      '<p class="small muted">Semua proyek mesin, APEX CAD, dan arsip sinkron dua arah ' +
      "antar HP/tablet/komputer untuk akun ini. Offline tetap jalan; perubahan " +
      "mengantre dan terkirim saat online. Konflik dua perangkat disimpan dua-duanya.</p>" +
      '<p class="small">Keadaan: <b id="f3Net">' + (navigator.onLine ? "online" : "offline") +
      '</b> · <span id="f3Antrean">antrean kosong</span> · terakhir sinkron ' +
      '<span id="f3Terakhir">-</span></p>' +
      '<p id="f3Status" class="ok small">' + esc(keadaan.pesan) + "</p>" +
      '<div style="display:flex;flex-wrap:wrap;gap:.45rem;align-items:center">' +
      '<button class="btn small" id="f3Sinkron" type="button">🔄 Sinkron sekarang</button>' +
      '<label class="small">Perangkat ini <input id="f3NamaPerangkat" style="width:11rem"></label>' +
      '<label class="small">Tampilkan <select id="f3Saring">' +
      '<option value="semua">Semua</option><option value="mesin">Proyek mesin</option>' +
      '<option value="cad">APEX CAD</option><option value="arsip">Arsip</option>' +
      '<option value="berkas">Berkas besar</option></select></label></div>' +
      '<div id="f3Daftar" style="margin-top:.6rem"></div>' +
      '<div id="f3Versi"></div></div>' +
      '<div class="card"><h3 style="margin-top:0">🔗 Berbagi tautan</h3>' +
      '<p class="small muted">Tekan Bagikan pada proyek di atas. Tautan bertoken acak kuat; ' +
      "server hanya menyimpan hash-nya dan tautan tampil sekali.</p>" +
      '<label class="small">Kedaluwarsa <select id="f3Kedaluwarsa">' +
      '<option value="1">1 hari</option><option value="7" selected>7 hari</option>' +
      '<option value="30">30 hari</option><option value="90">90 hari (maks)</option>' +
      "</select></label>" +
      '<div id="f3HasilTautan"></div><div id="f3Tautan" style="margin-top:.5rem"></div></div>' +
      '<div class="card"><h3 style="margin-top:0">📦 Berkas besar &amp; cadangan</h3>' +
      '<p class="small muted">Berkas besar naik ke penyimpanan pribadi akun ini dan ' +
      "muncul di perangkat lain.</p>" +
      '<input type="file" id="f3Berkas"> ' +
      '<button class="btn ghost small" id="f3UnggahBerkas" type="button">⬆ Unggah berkas</button>' +
      '<hr><p class="small"><b>Cadangan satu tombol</b> — semua proyek + arsip di perangkat ini.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.45rem">' +
      '<button class="btn small" id="f3EksporZip" type="button">⬇ Cadangan ZIP</button>' +
      '<button class="btn ghost small" id="f3EksporJson" type="button">⬇ Cadangan JSON</button></div>' +
      '<p class="small" style="margin-top:.7rem">Pulihkan: <input type="file" id="f3Impor" ' +
      'accept=".zip,.json,application/zip,application/json"> ' +
      '<label><input type="checkbox" id="f3Timpa"> timpa semua</label> ' +
      '<button class="btn ghost small" id="f3ImporBtn" type="button">⬆ Impor cadangan</button></p>' +
      '<details class="small"><summary>Panduan singkat</summary><ol>' +
      "<li>Kerja seperti biasa, online atau offline.</li>" +
      "<li>Tekan Sinkron sekarang (atau tunggu otomatis saat online).</li>" +
      "<li>Di perangkat lain, login akun sama lalu Sinkron — proyek muncul.</li>" +
      "<li>⚠ salinan konflik = versi perangkat ini disimpan terpisah; pilih yang dipakai, hapus yang lain.</li>" +
      "<li>Unduh cadangan ZIP berkala dan simpan di tempat aman.</li></ol></details></div>";
    $("f3Sinkron").addEventListener("click", function () {
      sinkronSekarang().then(renderTautan);
    });
    $("f3Saring").addEventListener("change", renderDaftar);
    $("f3Daftar").addEventListener("click", aksiDaftar);
    perangkat().then(function (dev) {
      var inp = $("f3NamaPerangkat");
      if (inp) {
        inp.value = dev.nama;
        inp.addEventListener("change", function () {
          dev.nama = inp.value.trim() || dev.nama;
          perangkatCache = dev;
          f3kv.set("meta:perangkat", dev);
        });
      }
    });
    $("f3UnggahBerkas").addEventListener("click", function () {
      var berkas = ($("f3Berkas").files || [])[0];
      if (!berkas) { keadaan.pesan = "Pilih berkas dulu."; keadaan.galat = true; kabari(); return; }
      if (!userId()) { keadaan.pesan = "Login dulu untuk unggah berkas."; keadaan.galat = true; kabari(); return; }
      var namaAman = berkas.name.replace(/[^\w.\-]+/g, "_");
      var path = userId() + "/fase3-berkas/" + Date.now() + "-" + namaAman;
      bucketUnggah(path, berkas).then(function () {
        var b = { kunci: "berkas:" + path.split("/").pop(), jenis: "berkas",
          mesin: null, idLokal: path.split("/").pop(), idServer: path,
          nama: berkas.name, data: { path: path, ukuran: berkas.size },
          versi: 1, baseVersi: 1, baseHash: null, hash: null, diubah: sekarang(),
          dihapus: null, perangkat: (perangkatCache || {}).nama || "-",
          kotor: false, konflikDari: null };
        return simpanButir(b);
      }).then(function () {
        keadaan.pesan = "Berkas terunggah ✓"; keadaan.galat = false; kabari(); renderDaftar();
      }).catch(function (e) {
        keadaan.pesan = "Unggah gagal: " + e.message; keadaan.galat = true; kabari();
      });
    });
    $("f3EksporZip").addEventListener("click", function () {
      eksporCadangan("zip").then(function (n) {
        keadaan.pesan = "Cadangan ZIP dibuat (" + n + " butir)."; keadaan.galat = false; kabari();
      });
    });
    $("f3EksporJson").addEventListener("click", function () {
      eksporCadangan("json").then(function (n) {
        keadaan.pesan = "Cadangan JSON dibuat (" + n + " butir)."; keadaan.galat = false; kabari();
      });
    });
    $("f3ImporBtn").addEventListener("click", function () {
      var berkas = ($("f3Impor").files || [])[0];
      if (!berkas) { keadaan.pesan = "Pilih berkas cadangan dulu."; keadaan.galat = true; kabari(); return; }
      berkas.arrayBuffer().then(function (buf) {
        return imporCadangan(new Uint8Array(buf), $("f3Timpa").checked);
      }).then(function (g) {
        keadaan.pesan = "Impor selesai: " + g.diterapkan + " diterapkan, " +
          g.dilewati + " dilewati (lebih lama/sama). Sinkron untuk mengirim.";
        keadaan.galat = false; kabari(); renderDaftar(); segarkanAntrean();
      }).catch(function (e) {
        keadaan.pesan = "Impor gagal: " + e.message; keadaan.galat = true; kabari();
      });
    });
    renderDaftar(); renderTautan(); segarkanAntrean();
  }
  function bukaSinkron() {
    var view = $("view-sinkron");
    if (!view) {
      view = document.createElement("main");
      view.id = "view-sinkron"; view.className = "wrap hidden";
      var app = $("screen-app");
      if (app) app.appendChild(view);
    }
    ["dash", "chat", "tasks", "archives", "files", "projects", "events",
     "mesin", "injection", "injdetail", "kepala", "cad", "sinkron"].forEach(function (x) {
      var el = $("view-" + x);
      if (el) el.classList.toggle("hidden", x !== "sinkron");
    });
    document.querySelectorAll("#tabs button").forEach(function (b) {
      b.classList.toggle("on", b.dataset.view === "sinkron");
    });
    document.body.classList.remove("chatmode");
    var top = $("appTopbar"); if (top) top.classList.remove("hidden");
    if (window.closeSidebar) window.closeSidebar();
    bangunPanel(); renderDaftar(); renderTautan(); kabari();
    window.scrollTo(0, 0);
  }
  function pasangTab() {
    var tabs = $("tabs");
    if (!tabs || $("tabSinkron")) return;
    var b = document.createElement("button");
    b.id = "tabSinkron"; b.dataset.view = "sinkron";
    b.innerHTML = '<span class="ic">🔄</span>Sinkron';
    b.addEventListener("click", bukaSinkron);
    var cadBtn = $("tabCad");
    var mesinBtn = tabs.querySelector('[data-view="mesin"]');
    var acuan = cadBtn || mesinBtn;
    if (acuan && acuan.nextSibling) tabs.insertBefore(b, acuan.nextSibling);
    else if (acuan) tabs.appendChild(b);
    else tabs.appendChild(b);
  }
  function penandaVersi() {
    var f1 = $("f1Ver");
    if (f1 && /v7[45]/.test(f1.innerHTML))
      f1.innerHTML = f1.innerHTML.replace(/v7[0-9]/, VERSI);
    var f2 = $("f2Ver");
    if (f2) f2.textContent = "APEX NEXUS " + VERSI;
  }
  function init() {
    var token = null;
    try { token = new URLSearchParams(location.search).get("share"); } catch (e) {}
    if (token) tampilBagian(token);
    pasangTab(); penandaVersi();
    if (window.MutationObserver) {
      var mo = new MutationObserver(function () { pasangTab(); penandaVersi(); });
      mo.observe(document.body, { childList: true, subtree: true });
      setTimeout(function () { mo.disconnect(); }, 15000);
    }
    window.addEventListener("online", function () { kabari(); sinkronSekarang(); });
    window.addEventListener("offline", kabari);
    kumpulkanLokal().then(segarkanAntrean).catch(function () {});
    if (userId() && navigator.onLine)
      setTimeout(function () { sinkronSekarang(); }, 2500);
  }

  window.ApexFase3 = {
    versi: VERSI, buka: bukaSinkron, sinkronSekarang: sinkronSekarang,
    keadaan: keadaan,
    _uji: { stabil: stabil, sha256hex: sha256hex, hashData: hashData,
      uuidDariHash: uuidDariHash, tokenAcak: tokenAcak, crc32: crc32,
      zipBytes: zipBytes, zipBaca: zipBaca, ringkasData: ringkasData,
      bungkus: bungkus, bukaBungkus: bukaBungkus, buatCadangan: buatCadangan,
      cadanganZip: cadanganZip, bacaCadangan: bacaCadangan,
      gabungCadangan: gabungCadangan, validasiCadangan: validasiCadangan,
      bandingVersi: bandingVersi, kumpulkanLokal: kumpulkanLokal,
      muatButir: muatButir, muatAntrean: muatAntrean, simpanButir: simpanButir,
      daftarVersi: daftarVersi, pulihkanVersi: pulihkanVersi, tambahAntre: tambahAntre,
      buatTautan: buatTautan, ambilBagian: ambilBagian,
      eksporCadangan: eksporCadangan, imporCadangan: imporCadangan,
      perangkat: perangkat }
  };
  if (typeof document !== "undefined" && document.getElementById) {
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", init);
    else init();
  }
})();
