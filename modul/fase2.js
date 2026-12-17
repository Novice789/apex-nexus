"use strict";
/* APEX NEXUS Fase 2 (v75): pemuat modul mesin + penyedia ctx sesuai
   KONTRAK-MODUL.md. Sembilan mesin dimuat malas dari modul/mesin-<nama>.js
   saat tombol/kartu diketuk, lalu di-cache SW. APEX CAD tetap dari fase1.js.
   Shell lama mesin-langsung.js disembunyikan, berkasnya tidak dihapus. */
(function () {
  var VERSI = "v75";
  var DEFS = [
    ["design", "Design", "🎨"], ["animasi", "Animasi", "🎞️"],
    ["pemindai", "Pemindai", "🔎"], ["chatbot", "Chatbot", "🤖"],
    ["appbuilder", "App Builder", "🏗️"], ["studio", "APEX Studio", "💻"],
    ["backsound", "Backsound", "🎵"], ["injection", "Injection", "💉"],
    ["induk", "Mesin Induk", "🕹️"]
  ];
  var JENIS_KERJA = ["injection-audit", "build-apk", "colmap-padat",
    "render-panjang", "model-besar", "dwg", "ffmpeg", "lainnya"];
  /* Tabel persen statis jujur diisi koordinator; jangan ditimpa bila sudah ada. */
  window.ApexFase2Persen = window.ApexFase2Persen || {};
  window.ApexMesin2 = window.ApexMesin2 || {};

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function download(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }
  function downloadText(text, name, type) {
    download(new Blob([text], { type: type || "text/plain;charset=utf-8" }), name);
  }

  /* ZIP tanpa kompresi (stored). files: [{name, data:Uint8Array|string}] */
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
  function zipStore(files) {
    var enc = new TextEncoder(), chunks = [], central = [], offset = 0;
    files.forEach(function (f) {
      var name = enc.encode(f.name);
      var data = f.data instanceof Uint8Array ? f.data
        : enc.encode(f.data != null ? String(f.data) : String(f.text || ""));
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
    return new Blob(chunks.concat(central, [new Uint8Array(end.buffer)]),
      { type: "application/zip" });
  }

  /* ---------- ctx ---------- */
  function api(path, opts) {
    if (typeof window.api !== "function")
      return Promise.reject(new Error("Sesi belum siap."));
    return window.api(path, opts || {});
  }
  function simpanArsip(judul, kesimpulan) {
    return api("/rest/v1/apex_archives", {
      method: "POST", body: { title: String(judul), conclusion: String(kesimpulan) }
    });
  }
  /* IndexedDB lokal per mesin; cadangan localStorage, lalu memori. */
  var memStore = {};
  function idb() {
    return new Promise(function (res, rej) {
      if (typeof indexedDB === "undefined") { rej(new Error("IndexedDB tidak ada")); return; }
      var r = indexedDB.open("apex-fase2", 1);
      r.onupgradeneeded = function () { r.result.createObjectStore("kv"); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error || new Error("IndexedDB gagal")); };
    });
  }
  function idbOp(mode, fn) {
    return idb().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction("kv", mode), st = tx.objectStore("kv");
        var req = fn(st);
        tx.oncomplete = function () { db.close(); res(req && req.result); };
        tx.onerror = function () { db.close(); rej(tx.error); };
      });
    });
  }
  function store(mesin) {
    var pre = String(mesin) + ":";
    function lsGet(k) {
      try {
        var v = localStorage.getItem("apex-fase2:" + pre + k);
        return v == null ? null : JSON.parse(v);
      } catch (e) { return pre + k in memStore ? memStore[pre + k] : null; }
    }
    return {
      get: function (k) {
        return idbOp("readonly", function (st) { return st.get(pre + k); })
          .then(function (v) { return v === undefined ? null : v; })
          .catch(function () { return lsGet(k); });
      },
      set: function (k, v) {
        var val = v === undefined ? null : JSON.parse(JSON.stringify(v));
        return idbOp("readwrite", function (st) { return st.put(val, pre + k); })
          .then(function () { return val; })
          .catch(function () {
            try { localStorage.setItem("apex-fase2:" + pre + k, JSON.stringify(val)); }
            catch (e) { memStore[pre + k] = val; }
            return val;
          });
      },
      del: function (k) {
        return idbOp("readwrite", function (st) { return st.delete(pre + k); })
          .catch(function () {
            try { localStorage.removeItem("apex-fase2:" + pre + k); } catch (e) {}
            delete memStore[pre + k];
          });
      },
      keys: function () {
        return idbOp("readonly", function (st) { return st.getAllKeys(); })
          .then(function (ks) {
            return (ks || []).filter(function (k) { return String(k).indexOf(pre) === 0; })
              .map(function (k) { return String(k).slice(pre.length); });
          })
          .catch(function () {
            var out = [];
            try {
              for (var i = 0; i < localStorage.length; i++) {
                var k = localStorage.key(i), p = "apex-fase2:" + pre;
                if (k && k.indexOf(p) === 0) out.push(k.slice(p.length));
              }
            } catch (e) {
              Object.keys(memStore).forEach(function (k) {
                if (k.indexOf(pre) === 0) out.push(k.slice(pre.length));
              });
            }
            return out;
          });
      }
    };
  }
  function sinkron(mesin) {
    return {
      kirim: function (nama, data) {
        return api("/rest/v1/apex_machine_projects", {
          method: "POST", prefer: "return=representation",
          body: { mesin: String(mesin), name: String(nama), data: data }
        }).then(function (rows) { return Array.isArray(rows) ? rows[0] : rows; });
      },
      daftar: function () {
        return api("/rest/v1/apex_machine_projects?select=id,mesin,name,created_at,updated_at" +
          "&mesin=eq." + encodeURIComponent(mesin) + "&order=updated_at.desc&limit=50");
      },
      ambil: function (id) {
        return api("/rest/v1/apex_machine_projects?select=*&id=eq." +
          encodeURIComponent(id) + "&limit=1")
          .then(function (rows) { return Array.isArray(rows) ? rows[0] || null : rows; });
      }
    };
  }
  function kirimKerja(jenis, judul, masukan) {
    if (JENIS_KERJA.indexOf(jenis) < 0)
      return Promise.reject(new Error("Jenis kerja tidak dikenal: " + jenis));
    return api("/rest/v1/apex_jobs", {
      method: "POST", prefer: "return=representation",
      body: { jenis: jenis, judul: String(judul), masukan: masukan || {}, status: "antri" }
    }).then(function (rows) { return Array.isArray(rows) ? rows[0] : rows; });
  }
  function daftarKerja() {
    return api("/rest/v1/apex_jobs?select=*&order=created_at.desc&limit=50");
  }
  function status(el, pesan, isErr) {
    if (!el || !el.querySelector) return;
    var s = el.querySelector("[data-status]");
    if (s) { s.textContent = pesan; s.className = isErr ? "err small" : "ok small"; }
  }
  function buatCtx() {
    var s = null;
    try { s = window.session && window.session(); } catch (e) { s = null; }
    return {
      api: api, session: s,
      userId: s && s.user ? s.user.id : null,
      email: s && s.user ? s.user.email : null,
      esc: esc, download: download, downloadText: downloadText, zipStore: zipStore,
      simpanArsip: simpanArsip, store: store, sinkron: sinkron,
      kirimKerja: kirimKerja, daftarKerja: daftarKerja, status: status
    };
  }

  /* ---------- pemuat malas + shell ---------- */
  var loaded = {}, cleanupAktif = null, aktif = null;
  function loadScript(src) {
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src; s.onload = res;
      s.onerror = function () { delete loaded[src]; rej(new Error("Gagal memuat " + src)); };
      document.head.appendChild(s);
    });
    return loaded[src];
  }
  function persenTeks(p) {
    return "±" + String(p).replace(".", ",") + "%";
  }
  function perbaruiKartu(key, persen) {
    var def = DEFS.filter(function (d) { return d[0] === key; })[0];
    if (!def || persen == null) return;
    document.querySelectorAll("#mesinTiles > .card").forEach(function (c) {
      var name = (c.querySelector("b") || {}).textContent || "";
      if (name !== def[1]) return;
      c.querySelectorAll("div").forEach(function (d) {
        if (/±?[\d.,]+%/.test(d.textContent) && d.children.length === 0)
          d.textContent = persenTeks(persen);
      });
    });
  }
  function buka(key) {
    var panel = $("f2Panel"); if (!panel) return Promise.resolve();
    if (cleanupAktif) { try { cleanupAktif(); } catch (e) {} cleanupAktif = null; }
    aktif = key;
    document.querySelectorAll("#f2Buttons button").forEach(function (b) {
      b.classList.toggle("on", b.dataset.mesin === key);
    });
    panel.innerHTML = '<p class="muted small">Memuat modul…</p>';
    var siap = window.ApexMesin2[key] ? Promise.resolve()
      : loadScript("modul/mesin-" + key + ".js?v=80");
    return siap.then(function () {
      var mod = window.ApexMesin2[key];
      if (!mod || typeof mod.mount !== "function")
        throw new Error("Modul " + key + " tidak terdaftar.");
      if (aktif !== key) return; /* sudah pindah sebelum termuat */
      panel.innerHTML = "";
      var c = mod.mount(panel, buatCtx());
      cleanupAktif = typeof c === "function" ? c : null;
      if (mod.persen != null) perbaruiKartu(key, mod.persen);
      panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }).catch(function (e) {
      if (aktif !== key) return;
      panel.innerHTML = '<div class="card"><b>Modul belum termuat.</b>' +
        '<div class="small muted">' + esc(e.message) +
        " Perlu internet sekali untuk unduhan pertama; sesudah itu offline.</div></div>";
    });
  }
  function sembunyikanShellLama() {
    var lama = $("mesinLangsung");
    if (lama && lama.style.display !== "none") lama.style.display = "none";
  }
  function penandaVersi() {
    var f1 = $("f1Ver");
    if (f1) {
      if (/v74/.test(f1.innerHTML)) f1.innerHTML = f1.innerHTML.replace("v74", VERSI);
      return;
    }
    var foot = document.querySelector(".side-foot");
    if (foot && !$("f2Ver")) {
      var v = document.createElement("div");
      v.id = "f2Ver"; v.className = "small muted";
      v.style.cssText = "text-align:center;margin-top:.5rem";
      v.textContent = "APEX NEXUS " + VERSI;
      foot.appendChild(v);
    }
  }
  function wireCards() {
    document.querySelectorAll("#mesinTiles > .card").forEach(function (c) {
      var name = (c.querySelector("b") || {}).textContent || "";
      var def = DEFS.filter(function (d) { return d[1] === name; })[0];
      if (!def) return; /* APEX CAD urusan fase1 */
      var statis = window.ApexFase2Persen[def[0]];
      if (statis != null && c.dataset.f2Persen !== String(statis)) {
        c.dataset.f2Persen = String(statis);
        perbaruiKartu(def[0], statis);
      }
      if (c.dataset.f2) return;
      c.dataset.f2 = "1"; c.style.cursor = "pointer";
      c.title = "Ketuk untuk membuka " + def[1];
      c.addEventListener("click", function () { buka(def[0]); });
    });
  }
  function buildShell() {
    var view = $("view-mesin"); if (!view) return;
    sembunyikanShellLama(); penandaVersi(); wireCards();
    if (!$("mesinFase2")) {
      var box = document.createElement("div");
      box.id = "mesinFase2"; box.className = "card";
      box.innerHTML =
        '<h3 style="margin-top:0">▶️ Mesin di APEX NEXUS</h3>' +
        '<p class="small muted">Ketuk mesin untuk membuka. Kerja ringan jalan di browser; ' +
        "yang berat dikirim ke komputer kantor.</p>" +
        '<div id="f2Buttons" style="display:flex;flex-wrap:wrap;gap:.45rem"></div>' +
        '<div id="f2Panel" style="margin-top:.8rem"></div>';
      var tiles = $("mesinTiles");
      if (tiles && tiles.parentNode) tiles.parentNode.insertBefore(box, tiles);
      else view.appendChild(box);
      var btns = $("f2Buttons");
      DEFS.forEach(function (d) {
        var b = document.createElement("button");
        b.className = "btn ghost small"; b.type = "button";
        b.dataset.mesin = d[0]; b.textContent = d[2] + " " + d[1];
        b.addEventListener("click", function () { buka(d[0]); });
        btns.appendChild(b);
      });
    }
  }
  function init() {
    buildShell();
    /* Shell lama / kartu / penanda fase1 bisa muncul sesudah fase2. */
    if (window.MutationObserver) {
      var mo = new MutationObserver(function () {
        sembunyikanShellLama(); penandaVersi(); wireCards();
        if (!$("mesinFase2")) buildShell();
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  window.ApexFase2 = {
    versi: VERSI, buka: buka, ctx: buatCtx, defs: DEFS,
    _uji: { crc32: crc32, zipStore: zipStore, esc: esc, persenTeks: persenTeks,
      kirimKerja: kirimKerja, JENIS_KERJA: JENIS_KERJA }
  };
  if (typeof document !== "undefined" && document.getElementById) {
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", init);
    else init();
  }
})();
