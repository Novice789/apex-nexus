"use strict";
/* Injection di APEX (Fase 2): layar sederhana — cek ringan di browser
   (SHA-256, daftar isi ZIP/APK, izin dari AndroidManifest biner bila terbaca),
   audit penuh dikirim ke komputer kantor via ctx.kirimKerja('injection-audit').
   Wajib centang kepemilikan/izin; tanpa centang tidak bisa kirim.
   Berkas tidak diunggah dari sini: yang terkirim nama, ukuran, hash, dan
   hasil cek ringan (atau tautan bila diisi). */
(function () {
  window.ApexMesin2 = window.ApexMesin2 || {};

  /* ---------- logika murni (diuji node) ---------- */
  function zipDetail(buf) {
    var view = new DataView(buf), out = [], eocd = -1;
    for (var i = buf.byteLength - 22; i >= 0 && i > buf.byteLength - 66000; i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) return null;
    var count = view.getUint16(eocd + 10, true), off = view.getUint32(eocd + 16, true);
    var dec = new TextDecoder();
    for (var n = 0; n < count && off + 46 <= buf.byteLength; n++) {
      if (view.getUint32(off, true) !== 0x02014b50) break;
      var nameLen = view.getUint16(off + 28, true),
        extraLen = view.getUint16(off + 30, true),
        commentLen = view.getUint16(off + 32, true);
      out.push({
        name: dec.decode(new Uint8Array(buf, off + 46, nameLen)),
        method: view.getUint16(off + 10, true),
        compSize: view.getUint32(off + 20, true),
        size: view.getUint32(off + 24, true),
        localOff: view.getUint32(off + 42, true)
      });
      off += 46 + nameLen + extraLen + commentLen;
    }
    return out;
  }
  function zipEntries(buf) {
    var d = zipDetail(buf);
    return d ? d.map(function (e) { return e.name; }) : null;
  }
  function ringkasEntri(names) {
    return {
      total: names.length,
      manifest: names.indexOf("AndroidManifest.xml") >= 0,
      dex: names.filter(function (n) { return /^classes\d*\.dex$/.test(n); }).length,
      native: names.filter(function (n) { return /^lib\/.+\.so$/.test(n); }).length,
      contoh: names.slice(0, 12)
    };
  }
  /* String pool AXML: kembalikan semua string, atau null bila bukan AXML. */
  function stringPoolAxml(buf) {
    var v = new DataView(buf);
    if (buf.byteLength < 8 || v.getUint16(0, true) !== 0x0003) return null;
    var off = v.getUint16(2, true); /* headerSize berkas */
    while (off + 8 <= buf.byteLength) {
      var type = v.getUint16(off, true), size = v.getUint32(off + 4, true);
      if (size < 8) return null;
      if (type === 0x0001) { /* RES_STRING_POOL_TYPE */
        var count = v.getUint32(off + 8, true),
          flags = v.getUint32(off + 16, true),
          stringsStart = v.getUint32(off + 20, true),
          utf8 = (flags & 0x100) !== 0, out = [];
        for (var i = 0; i < count; i++) {
          var so = off + stringsStart + v.getUint32(off + 28 + i * 4, true);
          if (so >= buf.byteLength) continue;
          if (utf8) {
            var p = so, len8 = v.getUint8(p++);
            if (len8 & 0x80) p++; /* panjang UTF-16 */
            var blen = v.getUint8(p++);
            if (blen & 0x80) blen = ((blen & 0x7f) << 8) | v.getUint8(p++);
            out.push(new TextDecoder().decode(new Uint8Array(buf, p, Math.min(blen, buf.byteLength - p))));
          } else {
            var len16 = v.getUint16(so, true), q = so + 2;
            if (len16 & 0x8000) { len16 = ((len16 & 0x7fff) << 16) | v.getUint16(q, true); q += 2; }
            var s = "";
            for (var j = 0; j < len16 && q + j * 2 + 1 < buf.byteLength; j++)
              s += String.fromCharCode(v.getUint16(q + j * 2, true));
            out.push(s);
          }
        }
        return out;
      }
      off += size;
    }
    return null;
  }
  function izinDariManifest(buf) {
    var pool = stringPoolAxml(buf);
    if (!pool) return null;
    var seen = {}, out = [];
    pool.forEach(function (s) {
      if (/^android\.permission\.[A-Z0-9_]+$/.test(s) && !seen[s]) { seen[s] = 1; out.push(s); }
    });
    return out.sort();
  }
  function saringKerja(rows) {
    return (rows || []).filter(function (r) {
      return r && (r.jenis === "injection-audit" || /^injection/.test(String(r.jenis || "")));
    });
  }
  function bolehKirim(centang, adaBerkas, tautan) {
    return !!centang && (!!adaBerkas || /^https?:\/\/\S+$/.test(String(tautan || "").trim()));
  }
  function hexHash(bufHash) {
    return Array.from(new Uint8Array(bufHash)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  async function ekstrakEntri(buf, entry) {
    var v = new DataView(buf), lo = entry.localOff;
    if (v.getUint32(lo, true) !== 0x04034b50) throw new Error("Entri ZIP rusak.");
    var start = lo + 30 + v.getUint16(lo + 26, true) + v.getUint16(lo + 28, true);
    var comp = new Uint8Array(buf, start, entry.compSize);
    if (entry.method === 0) return comp.slice().buffer;
    if (entry.method === 8 && typeof DecompressionStream !== "undefined") {
      var ds = new DecompressionStream("deflate-raw");
      var stream = new Blob([comp]).stream().pipeThrough(ds);
      return await new Response(stream).arrayBuffer();
    }
    throw new Error("Kompresi entri tidak didukung browser ini.");
  }

  /* ---------- UI ---------- */
  function mount(el, ctx) {
    el.innerHTML =
      '<p class="small muted">Cek ringan jalan di browser, berkas tidak diunggah. ' +
      "Audit penuh dikerjakan komputer kantor.</p>" +
      '<label>Berkas APK/ZIP</label>' +
      '<input id="inj2File" type="file" accept=".apk,.zip">' +
      '<label>atau tautan web/APK</label>' +
      '<input id="inj2Url" placeholder="https://…">' +
      '<label style="display:flex;gap:.5rem;align-items:flex-start;margin-top:.6rem">' +
      '<input id="inj2Izin" type="checkbox" style="margin-top:.2rem">' +
      "<span>Ini milik saya / saya punya izin tertulis untuk mengauditnya.</span></label>" +
      '<div style="margin-top:.6rem;display:flex;gap:.5rem;flex-wrap:wrap">' +
      '<button class="btn small" id="inj2Cek" type="button">Cek ringan</button>' +
      '<button class="btn small" id="inj2Kirim" type="button" disabled>Kirim audit penuh ke kantor</button>' +
      '<button class="btn ghost small" id="inj2Simpan" type="button">Simpan ke Arsip</button>' +
      '<button class="btn ghost small" id="inj2Segar" type="button">Segarkan hasil kantor</button></div>' +
      '<pre id="inj2Out" class="small" style="white-space:pre-wrap;background:rgba(127,127,127,.12);' +
      'border-radius:.7rem;padding:.7rem;min-height:3rem"></pre>' +
      '<h4 style="margin:.6rem 0 .3rem">Hasil kerja kantor</h4>' +
      '<div id="inj2Hasil"><p class="muted small">Belum dimuat.</p></div>' +
      '<p data-status class="small"></p>';
    function $(id) { return el.querySelector("#" + id); }
    var last = "", lastInfo = null, hidup = true;
    function say(m, e) { ctx.status(el, m, e); }
    function segarkanTombol() {
      var f = $("inj2File").files && $("inj2File").files[0];
      $("inj2Kirim").disabled = !bolehKirim($("inj2Izin").checked, !!f, $("inj2Url").value);
    }
    ["inj2Izin", "inj2File", "inj2Url"].forEach(function (id) {
      $(id).addEventListener("change", segarkanTombol);
      $(id).addEventListener("input", segarkanTombol);
    });

    async function muatHasil() {
      try {
        var rows = saringKerja(await ctx.daftarKerja());
        if (!hidup) return;
        $("inj2Hasil").innerHTML = rows.length ? rows.map(function (r) {
          var ring = r.hasil && (r.hasil.ringkasan || r.hasil.summary) || r.ringkasan || "";
          return '<div class="card" style="margin:.4rem 0"><b>' + ctx.esc(r.judul || r.jenis) +
            '</b><div class="small muted">' + ctx.esc(r.status || "-") + " · " +
            ctx.esc(r.created_at ? new Date(r.created_at).toLocaleString("id-ID") : "") + "</div>" +
            (ring ? '<div class="small">' + ctx.esc(ring) + "</div>" : "") +
            (r.galat ? '<div class="err small">' + ctx.esc(r.galat) + "</div>" : "") + "</div>";
        }).join("") : '<p class="muted small">Belum ada audit Injection terkirim.</p>';
      } catch (e) {
        if (hidup) $("inj2Hasil").innerHTML =
          '<p class="err small">Gagal memuat hasil: ' + ctx.esc(e.message) + "</p>";
      }
    }

    $("inj2Cek").addEventListener("click", async function () {
      var f = $("inj2File").files && $("inj2File").files[0];
      var url = $("inj2Url").value.trim();
      if (!f && !url) { say("Pilih berkas atau isi tautan dulu.", true); return; }
      this.disabled = true;
      try {
        var lines = [];
        lastInfo = { tautan: url || null };
        if (f) {
          var buf = await f.arrayBuffer();
          var hex = hexHash(await crypto.subtle.digest("SHA-256", buf));
          lines.push("Berkas: " + f.name,
            "Ukuran: " + f.size.toLocaleString("id-ID") + " byte", "SHA-256: " + hex);
          lastInfo.berkas = { nama: f.name, ukuran: f.size, sha256: hex };
          var detail = zipDetail(buf);
          if (detail) {
            var r = ringkasEntri(detail.map(function (e) { return e.name; }));
            lines.push("Isi ZIP/APK: " + r.total + " entri",
              "AndroidManifest.xml: " + (r.manifest ? "ada" : "tidak ada"),
              "classes.dex: " + r.dex + " berkas",
              "Pustaka native (.so): " + r.native + " berkas",
              "Contoh entri: " + r.contoh.join(", "));
            lastInfo.berkas.entri = r;
            var man = detail.filter(function (e) { return e.name === "AndroidManifest.xml"; })[0];
            if (man) {
              try {
                var izin = izinDariManifest(await ekstrakEntri(buf, man));
                if (izin) {
                  lines.push("Izin terbaca dari manifest (" + izin.length + "): " +
                    (izin.join(", ") || "tidak ada"));
                  lastInfo.berkas.izin = izin;
                } else lines.push("Izin manifest tidak terbaca (format biner tidak dikenal).");
              } catch (e2) {
                lines.push("Izin manifest tidak terbaca: " + e2.message);
              }
            }
          } else lines.push("Bukan ZIP/APK yang terbaca daftar isinya.");
        }
        if (url) lines.push("Tautan: " + url);
        lines.push("Catatan: cek ringan saja, bukan vonis aman.");
        last = lines.join("\n");
        $("inj2Out").textContent = last;
        say("Cek ringan selesai.");
      } catch (e) { say("Gagal cek: " + e.message, true); }
      this.disabled = false; segarkanTombol();
    });

    $("inj2Kirim").addEventListener("click", async function () {
      var f = $("inj2File").files && $("inj2File").files[0];
      var url = $("inj2Url").value.trim();
      if (!bolehKirim($("inj2Izin").checked, !!f, url)) {
        say("Centang kepemilikan/izin wajib, dan isi berkas atau tautan.", true); return;
      }
      this.disabled = true;
      try {
        var masukan = lastInfo || { tautan: url || null,
          berkas: f ? { nama: f.name, ukuran: f.size } : null };
        masukan.izin_dinyatakan = true;
        masukan.cek_ringan = last || null;
        var judul = "Audit Injection: " + (f ? f.name : url);
        await ctx.kirimKerja("injection-audit", judul, masukan);
        say("Terkirim ke antrean kantor. Hasil muncul di bawah bila selesai.");
        muatHasil();
      } catch (e) { say("Gagal kirim: " + e.message, true); }
      segarkanTombol();
    });

    $("inj2Simpan").addEventListener("click", async function () {
      if (!last) { say("Jalankan cek ringan dulu.", true); return; }
      try {
        await ctx.simpanArsip("Injection cek ringan", last);
        say("Tersimpan ke Gudang Arsip.");
      } catch (e) { say("Gagal simpan: " + e.message, true); }
    });
    $("inj2Segar").addEventListener("click", muatHasil);
    muatHasil();
    return function () { hidup = false; };
  }

  window.ApexMesin2.injection = {
    nama: "Injection", ikon: "💉", persen: 15, mount: mount,
    _uji: { zipDetail: zipDetail, zipEntries: zipEntries, ringkasEntri: ringkasEntri,
      stringPoolAxml: stringPoolAxml, izinDariManifest: izinDariManifest,
      saringKerja: saringKerja, bolehKirim: bolehKirim, hexHash: hexHash }
  };
})();
