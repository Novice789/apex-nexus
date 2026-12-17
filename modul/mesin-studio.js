"use strict";
/* APEX NEXUS Fase 2 — APEX Studio di browser.
   10 template proyek NYATA dari mesin-apex-studio 2.0.0
   (apexstudio/inti.py _isi_template), ditanam terkompresi.
   Editor multi-berkas + lint dasar + pratinjau sandbox TANPA
   allow-same-origin. Build APK/emulator: komputer kantor
   (JDK + Android SDK) lewat ctx.kirimKerja — tidak dijanjikan
   jalan di browser. */
(function () {
  var META = [{"id": "catatan", "nama": "Catatan (contoh nyata)", "bahasa": "Kotlin", "keterangan": "Aplikasi catatan simpan lokal, siap dikembangkan."}, {"id": "compose", "nama": "Kotlin + Jetpack Compose", "bahasa": "Kotlin", "keterangan": "Aplikasi modern Compose Material 3."}, {"id": "game", "nama": "Game Canvas", "bahasa": "Kotlin", "keterangan": "Game 2D SurfaceView, sentuh untuk bergerak."}, {"id": "java-views", "nama": "Java + XML Views", "bahasa": "Java", "keterangan": "Aplikasi Java klasik, tanpa dependensi berat."}, {"id": "kasir", "nama": "Kasir Sederhana (contoh nyata)", "bahasa": "Kotlin", "keterangan": "Kasir: daftar barang, keranjang, total, kembalian."}, {"id": "kosong", "nama": "Proyek Kosong", "bahasa": "-", "keterangan": "Folder proyek kosong dengan README."}, {"id": "kotlin-views", "nama": "Kotlin + XML Views", "bahasa": "Kotlin", "keterangan": "Aplikasi Kotlin dengan layout XML."}, {"id": "pwa-capacitor", "nama": "Web/PWA + Capacitor", "bahasa": "Web", "keterangan": "Aplikasi web dibungkus jadi APK (jalur Mesin App Builder)."}, {"id": "tv", "nama": "Android TV", "bahasa": "Kotlin", "keterangan": "Aplikasi TV dengan fokus remote."}, {"id": "wear", "nama": "Wear OS", "bahasa": "Kotlin", "keterangan": "Aplikasi jam tangan Wear OS."}];
  var DATA_B64 = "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";
  var dataCache = null, dataJanji = null;

  function bongkar() {
    if (dataCache) return Promise.resolve(dataCache);
    if (dataJanji) return dataJanji;
    dataJanji = (async function () {
      if (typeof DecompressionStream === "undefined")
        throw new Error("Browser ini belum mendukung DecompressionStream; pakai Chrome/Edge terbaru.");
      var bin = atob(DATA_B64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var aliran = new Blob([bytes]).stream()
        .pipeThrough(new DecompressionStream("gzip"));
      dataCache = JSON.parse(await new Response(aliran).text());
      return dataCache;
    })();
    dataJanji.catch(function () { dataJanji = null; });
    return dataJanji;
  }

  /* ---------- logika murni (diuji node) ---------- */
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function slugify(nama) {
    var s = String(nama || "").toLowerCase().replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return s || "proyek";
  }
  function paketDariNama(nama) { /* meniru inti.paket_dari_nama */
    var ekor = slugify(nama).replace(/-/g, "");
    if (!/^[a-z]/.test(ekor)) ekor = "app" + ekor;
    return "id.apex." + ekor.slice(0, 30);
  }
  /* Buat berkas proyek dari template asli: ganti penanda nama/paket. */
  function buatProyek(data, templateId, nama) {
    var tpl = data.template[templateId];
    if (!tpl) throw new Error("Template tidak dikenal: " + templateId);
    nama = String(nama || "").replace(/[\x00-\x1f\x7f]/g, " ")
      .replace(/\s+/g, " ").trim().slice(0, 60) || "Aplikasi Saya";
    var paket = paketDariNama(nama), ekor = paket.split(".").pop();
    var berkas = {};
    Object.keys(tpl.berkas).forEach(function (path) {
      var pathBaru = path.split("__paket__").join(ekor);
      berkas[pathBaru] = tpl.berkas[path]
        .split("__NAMA__").join(nama)
        .split("id.apex.__paket__").join(paket)
        .split("__paket__").join(ekor);
    });
    return { nama: nama, paket: paket, template: templateId, berkas: berkas };
  }
  var POLA_RAHASIA = [ /* sama dengan POLA_RAHASIA inti.py */
    [/(api[_-]?key|secret|password|passwd|token)[^"'\n]{0,6}["'][^"'\n]{8,}["']/i,
      "Kemungkinan rahasia tertanam"],
    [/AKIA[0-9A-Z]{16}/, "Kemungkinan kunci AWS"],
    [/-----BEGIN (RSA |EC )?PRIVATE KEY-----/, "Kunci privat tertanam"],
    [/gh[pousr]_[A-Za-z0-9]{30,}/, "Kemungkinan token GitHub"]
  ];
  var IZIN_BERBAHAYA = ["READ_SMS", "SEND_SMS", "READ_CALL_LOG",
    "RECORD_AUDIO", "ACCESS_FINE_LOCATION", "READ_CONTACTS", "CAMERA",
    "READ_EXTERNAL_STORAGE", "WRITE_EXTERNAL_STORAGE",
    "MANAGE_EXTERNAL_STORAGE", "QUERY_ALL_PACKAGES"];
  function seimbang(teks, buka, tutup) {
    var n = 0, dalamString = null, lolos = false;
    for (var i = 0; i < teks.length; i++) {
      var c = teks[i];
      if (dalamString) {
        if (lolos) lolos = false;
        else if (c === "\\") lolos = true;
        else if (c === dalamString) dalamString = null;
        continue;
      }
      if (c === '"' || c === "'" || c === "`") dalamString = c;
      else if (c === buka) n++;
      else if (c === tutup) { n--; if (n < 0) return false; }
    }
    return n === 0;
  }
  /* Lint dasar: pola rahasia/izin/TODO/http dari lint_proyek asli +
     sintaks JS (kompilasi saja, tidak dijalankan), JSON, HTML/XML. */
  function lint(berkas) {
    var masalah = [];
    function tambah(tingkat, path, baris, pesan) {
      masalah.push({ tingkat: tingkat, path: path, baris: baris, pesan: pesan });
    }
    var namaBerkas = Object.keys(berkas);
    if (!namaBerkas.some(function (p) { return /AndroidManifest\.xml$/.test(p); }) &&
        namaBerkas.some(function (p) { return /\.(kt|java)$/.test(p); }))
      tambah("peringatan", "-", 0, "AndroidManifest.xml tidak ditemukan.");
    namaBerkas.forEach(function (path) {
      var isi = String(berkas[path] || "");
      if (/\.(keystore|jks)$/.test(path))
        tambah("bahaya", path, 0, "Keystore di dalam proyek — jangan ikut ZIP/Git.");
      isi.split("\n").forEach(function (baris, i) {
        POLA_RAHASIA.forEach(function (p) {
          if (p[0].test(baris))
            tambah("bahaya", path, i + 1, p[1] + " — pindahkan ke brankas/env.");
        });
        if (/TODO|FIXME/.test(baris))
          tambah("info", path, i + 1, "TODO/FIXME belum selesai.");
        if (/http:\/\/(?!schemas\.android\.com|www\.w3\.org)/.test(baris) &&
            /\.(kt|java|xml)$/.test(path))
          tambah("peringatan", path, i + 1, "URL http:// tidak terenkripsi, pakai https://.");
      });
      if (/AndroidManifest\.xml$/.test(path)) {
        var izin, rx = /android\.permission\.([A-Z_]+)/g;
        while ((izin = rx.exec(isi)))
          if (IZIN_BERBAHAYA.indexOf(izin[1]) >= 0)
            tambah("peringatan", path, 0, "Izin sensitif " + izin[1] +
              " — pastikan perlu + jelaskan di kebijakan privasi.");
        if (/android:debuggable="true"/.test(isi))
          tambah("bahaya", path, 0, "debuggable=true jangan ikut rilis.");
        if (/android:allowBackup="true"/.test(isi))
          tambah("info", path, 0, "allowBackup=true: data ikut cadangan sistem.");
      }
      if (/\.(kt|java)$/.test(path)) {
        if (isi.indexOf("!!") >= 0 && path.slice(-3) === ".kt")
          tambah("info", path, 0, "Operator !! (Kotlin) bisa crash bila null.");
        if (!seimbang(isi, "{", "}"))
          tambah("peringatan", path, 0, "Kurung kurawal tidak seimbang.");
        if (!seimbang(isi, "(", ")"))
          tambah("peringatan", path, 0, "Kurung biasa tidak seimbang.");
      }
      if (/\.js$/.test(path)) {
        try { new Function(isi); } /* kompilasi saja, TIDAK dieksekusi */
        catch (e) { tambah("peringatan", path, 0, "Sintaks JS: " + e.message); }
      }
      if (/\.(json|webmanifest)$/.test(path) && isi.trim()) {
        try { JSON.parse(isi); }
        catch (e) { tambah("peringatan", path, 0, "JSON tidak sah: " + e.message); }
      }
      if (/\.html?$/.test(path)) {
        ["<!DOCTYPE html>", "<html", "</html>", "<body", "</body>"]
          .forEach(function (tag) {
            if (isi.toLowerCase().indexOf(tag.toLowerCase()) < 0)
              tambah("peringatan", path, 0, "Tag hilang: " + tag);
          });
      }
      if (/\.xml$/.test(path) && isi.trim() &&
          !/^<\?xml|^<manifest|^<resources|^<LinearLayout|^<FrameLayout|^<androidx|^<vector|^<adaptive-icon|^<selector|^<shape/.test(isi.trim()))
        tambah("info", path, 0, "XML tidak diawali deklarasi/elemen yang dikenal.");
    });
    var urutan = { bahaya: 0, peringatan: 1, info: 2 };
    masalah.sort(function (a, b) {
      return urutan[a.tingkat] - urutan[b.tingkat] ||
        (a.path < b.path ? -1 : a.path > b.path ? 1 : a.baris - b.baris);
    });
    return masalah;
  }
  function adaBahaya(berkas) {
    return lint(berkas).some(function (m) { return m.tingkat === "bahaya"; });
  }
  /* Dokumen pratinjau: index.html proyek (css/js lokal di-inline) atau
     JS dibungkus penangkap console. Selalu dimuat ke iframe sandbox
     tanpa allow-same-origin oleh pemanggil. */
  function dokumenPratinjau(berkas, pathAktif) {
    var htmlPath = berkas[pathAktif] !== undefined && /\.html?$/.test(pathAktif)
      ? pathAktif
      : Object.keys(berkas).filter(function (p) {
          return /(^|\/)index\.html$/.test(p);
        })[0];
    if (htmlPath) {
      var dir = htmlPath.indexOf("/") >= 0
        ? htmlPath.slice(0, htmlPath.lastIndexOf("/") + 1) : "";
      var html = String(berkas[htmlPath]);
      html = html.replace(/<link[^>]+href="([^"]+\.css)"[^>]*>/gi,
        function (utuh, href) {
          var isi = berkas[dir + href] || berkas[href];
          return isi === undefined ? utuh
            : "<style>\n" + String(isi).replace(/<\/style/gi, "<\\/style") + "\n</style>";
        });
      html = html.replace(/<script[^>]+src="([^"]+\.js)"[^>]*>\s*<\/script>/gi,
        function (utuh, src) {
          var isi = berkas[dir + src] || berkas[src];
          return isi === undefined ? utuh
            : "<script>\n" + String(isi).replace(/<\/script/gi, "<\\/script") +
              "\n</" + "script>";
        });
      return html;
    }
    var jsPath = /\.js$/.test(pathAktif || "") ? pathAktif
      : Object.keys(berkas).filter(function (p) { return /\.js$/.test(p); })[0];
    if (!jsPath) return null;
    var kode = String(berkas[jsPath]).replace(/<\/script/gi, "<\\/script");
    return "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"utf-8\">" +
      "<title>Hasil jalan</title></head><body><pre id=\"out\"></pre><script>" +
      "var out=[];function tulis(){out.push([].map.call(arguments,String).join(' '));" +
      "document.getElementById('out').textContent=out.join('\\n')}" +
      "console.log=tulis;console.warn=tulis;console.error=tulis;" +
      "window.onerror=function(m){tulis('Error: '+m)};" +
      "try{\n" + kode + "\n}catch(e){tulis('Error: '+e.message)}" +
      "</" + "script></body></html>";
  }
  function pathAman(path) {
    path = String(path || "").trim().replace(/\\/g, "/");
    if (!path || path.charAt(0) === "/" || /(^|\/)\.\.(\/|$)/.test(path) ||
        /[\x00-\x1f]/.test(path)) return null;
    return path.slice(0, 200);
  }

  /* ---------- UI ---------- */
  function mount(el, ctx) {
    var esc = ctx.esc || escHtml;
    el.innerHTML =
      '<p class="muted small">10 template proyek asli APEX Studio 2.0.0. ' +
      'Sunting multi-berkas, lint, pratinjau web/JS di kotak pasir, ekspor ZIP. ' +
      'Build APK + emulator butuh JDK/Android SDK di komputer kantor — ' +
      'kirim lewat tugas, hasilnya kembali ke Papan Tugas.</p>' +
      '<label class="small">Template proyek</label>' +
      '<select id="st2-tpl" style="width:100%">' + META.map(function (m) {
        return '<option value="' + esc(m.id) + '">' + esc(m.nama) +
          " (" + esc(m.bahasa) + ")</option>";
      }).join("") + "</select>" +
      '<p id="st2-desk" class="muted small"></p>' +
      '<label class="small">Nama proyek</label>' +
      '<input id="st2-nama" value="Aplikasi Saya" maxlength="60" ' +
      'style="width:100%;box-sizing:border-box">' +
      '<div style="margin:.5rem 0;display:flex;gap:.5rem;flex-wrap:wrap">' +
      '<button class="btn small" id="st2-buat">Buat dari template</button>' +
      '<button class="btn ghost small" id="st2-tambah">+ Berkas</button>' +
      '<button class="btn ghost small" id="st2-hapus">Hapus berkas aktif</button></div>' +
      '<div id="st2-daftar" class="small" style="max-height:150px;overflow:auto;' +
      'border:1px solid var(--line,#ccc);border-radius:.7rem;padding:.4rem"></div>' +
      '<div id="st2-tab" style="display:flex;gap:.3rem;flex-wrap:wrap;margin:.5rem 0"></div>' +
      '<div style="display:flex;border:1px solid var(--line,#ccc);border-radius:.7rem;overflow:hidden">' +
      '<pre id="st2-nomor" aria-hidden="true" style="margin:0;padding:.6rem .4rem;' +
      'text-align:right;font-family:ui-monospace,monospace;font-size:.82rem;' +
      'line-height:1.45;background:rgba(127,127,127,.12);overflow:hidden;' +
      'min-width:2.2rem;user-select:none">1</pre>' +
      '<textarea id="st2-kode" rows="16" spellcheck="false" ' +
      'style="flex:1;border:0;padding:.6rem;font-family:ui-monospace,monospace;' +
      'font-size:.82rem;line-height:1.45;resize:vertical"></textarea></div>' +
      '<div style="margin-top:.6rem;display:flex;gap:.5rem;flex-wrap:wrap">' +
      '<button class="btn small" id="st2-lint">Lint / periksa</button>' +
      '<button class="btn small" id="st2-jalan">Jalankan pratinjau</button>' +
      '<button class="btn small" id="st2-zip">Unduh ZIP proyek</button>' +
      '<button class="btn ghost small" id="st2-simpan">Simpan lokal</button>' +
      '<button class="btn ghost small" id="st2-sinkron">Sinkron ke akun</button>' +
      '<button class="btn ghost small" id="st2-apk">Minta build APK/emulator (kantor)</button>' +
      "</div>" +
      '<pre id="st2-out" class="small" style="white-space:pre-wrap;' +
      'background:rgba(127,127,127,.12);border-radius:.7rem;padding:.7rem;' +
      'min-height:2.5rem"></pre>' +
      '<iframe id="st2-frame" title="Pratinjau proyek" ' +
      'sandbox="allow-scripts allow-modals" ' +
      'style="width:100%;height:300px;border:1px solid var(--line,#ccc);' +
      'border-radius:1rem;background:#fff;display:none"></iframe>' +
      '<p data-status class="small"></p>';
    function $(id) { return el.querySelector("#" + id); }
    function say(pesan, err) {
      if (ctx.status) ctx.status(el, pesan, err);
      else { var s = el.querySelector("[data-status]");
        if (s) { s.textContent = pesan; s.className = err ? "err small" : "ok small"; } }
    }
    var proyek = null, aktif = null, tabTerbuka = [], hidup = true;
    function simpanAktif() {
      if (proyek && aktif && proyek.berkas[aktif] !== undefined)
        proyek.berkas[aktif] = $("st2-kode").value;
    }
    function nomorBaris() {
      var n = $("st2-kode").value.split("\n").length, s = "";
      for (var i = 1; i <= n; i++) s += i + "\n";
      $("st2-nomor").textContent = s;
      $("st2-nomor").scrollTop = $("st2-kode").scrollTop;
    }
    function gambarDaftar() {
      var paths = proyek ? Object.keys(proyek.berkas).sort() : [];
      $("st2-daftar").innerHTML = paths.length ? paths.map(function (p) {
        return '<div><button class="btn ghost small" data-path="' + esc(p) +
          '" style="font-family:ui-monospace,monospace' +
          (p === aktif ? ";font-weight:700" : "") + '">' + esc(p) +
          "</button></div>";
      }).join("") : '<span class="muted">Belum ada proyek. Buat dari template.</span>';
      [].forEach.call($("st2-daftar").querySelectorAll("[data-path]"),
        function (b) {
          b.addEventListener("click", function () { buka(b.dataset.path); });
        });
      $("st2-tab").innerHTML = tabTerbuka.map(function (p) {
        return '<button class="btn ' + (p === aktif ? "" : "ghost ") +
          'small" data-tab="' + esc(p) + '">' +
          esc(p.split("/").pop()) + "</button>";
      }).join("");
      [].forEach.call($("st2-tab").querySelectorAll("[data-tab]"),
        function (b) {
          b.addEventListener("click", function () { buka(b.dataset.tab); });
        });
    }
    function buka(path) {
      if (!proyek || proyek.berkas[path] === undefined) return;
      simpanAktif(); aktif = path;
      if (tabTerbuka.indexOf(path) < 0) tabTerbuka.push(path);
      $("st2-kode").value = proyek.berkas[path];
      nomorBaris(); gambarDaftar();
    }
    function pasangProyek(p, pesan) {
      proyek = p; tabTerbuka = [];
      var paths = Object.keys(p.berkas).sort();
      var utama = paths.filter(function (x) {
        return /MainActivity\.(kt|java)$|index\.html$/.test(x);
      })[0] || paths[0];
      aktif = null; buka(utama);
      if (pesan) say(pesan);
    }
    function sinkronDeskripsi() {
      var m = META.filter(function (x) { return x.id === $("st2-tpl").value; })[0];
      if (m) $("st2-desk").textContent = m.keterangan;
    }
    sinkronDeskripsi();
    $("st2-tpl").addEventListener("change", sinkronDeskripsi);
    $("st2-buat").addEventListener("click", async function () {
      try {
        var p = buatProyek(await bongkar(), $("st2-tpl").value,
          $("st2-nama").value);
        pasangProyek(p, "Proyek " + p.nama + " dibuat (" +
          Object.keys(p.berkas).length + " berkas, paket " + p.paket + ").");
      } catch (e) { say(e.message, true); }
    });
    $("st2-tambah").addEventListener("click", function () {
      if (!proyek) return say("Buat proyek dulu.", true);
      var path = pathAman(prompt("Path berkas baru, mis. www/gaya.css"));
      if (!path) return say("Path tidak sah.", true);
      if (proyek.berkas[path] !== undefined) return say("Berkas sudah ada.", true);
      simpanAktif(); proyek.berkas[path] = ""; buka(path);
    });
    $("st2-hapus").addEventListener("click", function () {
      if (!proyek || !aktif) return;
      if (!confirm("Hapus berkas " + aktif + "?")) return;
      delete proyek.berkas[aktif];
      tabTerbuka = tabTerbuka.filter(function (p) { return p !== aktif; });
      aktif = null;
      var sisa = Object.keys(proyek.berkas).sort();
      if (sisa.length) buka(sisa[0]);
      else { $("st2-kode").value = ""; nomorBaris(); gambarDaftar(); }
    });
    $("st2-kode").addEventListener("input", nomorBaris);
    $("st2-kode").addEventListener("scroll", function () {
      $("st2-nomor").scrollTop = this.scrollTop;
    });
    $("st2-kode").addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        e.preventDefault();
        var a = this.selectionStart;
        this.setRangeText("    ", a, this.selectionEnd, "end");
        nomorBaris();
      }
    });
    function wajibProyek() {
      if (!proyek) throw new Error("Buat proyek dari template dulu.");
      simpanAktif(); return proyek;
    }
    $("st2-lint").addEventListener("click", function () {
      try {
        var p = wajibProyek(), m = lint(p.berkas);
        $("st2-out").textContent = m.length ? m.map(function (x) {
          return "[" + x.tingkat + "] " + x.path +
            (x.baris ? ":" + x.baris : "") + " — " + x.pesan;
        }).join("\n") : "Lint bersih. Tidak ada masalah ditemukan.";
        say(m.length ? m.length + " temuan lint." : "Lint bersih.",
          m.some(function (x) { return x.tingkat === "bahaya"; }));
      } catch (e) { say(e.message, true); }
    });
    $("st2-jalan").addEventListener("click", function () {
      try {
        var p = wajibProyek();
        var dok = dokumenPratinjau(p.berkas, aktif);
        if (!dok) return say("Tidak ada index.html / berkas .js untuk dijalankan. " +
          "Kotlin/Java dijalankan lewat build kantor.", true);
        var f = $("st2-frame");
        f.style.display = "block"; f.srcdoc = dok;
        say("Pratinjau jalan di kotak pasir (tidak bisa menyentuh sesi APEX).");
      } catch (e) { say(e.message, true); }
    });
    $("st2-zip").addEventListener("click", function () {
      try {
        var p = wajibProyek();
        if (adaBahaya(p.berkas))
          return say("Ekspor ditolak: ada temuan bahaya (rahasia/keystore). " +
            "Jalankan Lint, bersihkan dulu.", true);
        ctx.download(ctx.zipStore(Object.keys(p.berkas).sort().map(function (path) {
          return { name: path, data: p.berkas[path] };
        })), slugify(p.nama) + "-apex-studio.zip");
        say("ZIP proyek terunduh.");
      } catch (e) { say(e.message, true); }
    });
    $("st2-simpan").addEventListener("click", async function () {
      try {
        var p = wajibProyek(), st = ctx.store("studio");
        await st.set("terakhir", p);
        var daftar = (await st.get("daftar")) || [];
        daftar = daftar.filter(function (d) { return d.nama !== p.nama; });
        daftar.unshift({ nama: p.nama, template: p.template,
          disimpan: new Date().toISOString() });
        await st.set("daftar", daftar.slice(0, 20));
        say("Tersimpan lokal di perangkat ini (offline).");
      } catch (e) { say("Gagal simpan lokal: " + e.message, true); }
    });
    $("st2-sinkron").addEventListener("click", async function () {
      try {
        var p = wajibProyek();
        if (adaBahaya(p.berkas))
          return say("Sinkron ditolak: ada rahasia/keystore di proyek. Bersihkan dulu.", true);
        await ctx.sinkron("studio").kirim(p.nama,
          { jenis: "studio", proyek: p });
        say("Tersinkron ke akun APEX.");
      } catch (e) { say("Sinkron gagal (offline?): " + e.message, true); }
    });
    $("st2-apk").addEventListener("click", async function () {
      try {
        var p = wajibProyek();
        if (adaBahaya(p.berkas))
          return say("Tugas ditolak: ada rahasia/keystore di proyek. Bersihkan dulu.", true);
        await ctx.kirimKerja("build-apk",
          "Build APK APEX Studio: " + p.nama + " (" + p.template + ")",
          JSON.stringify({ sumber: "studio", nama: p.nama, paket: p.paket,
            template: p.template, berkas: p.berkas,
            catatan: "Build APK + uji emulator di komputer kantor " +
              "(JDK + Android SDK + Gradle). Browser tidak bisa build APK." }));
        say("Tugas build terkirim ke kantor. Hasil kembali lewat Papan Tugas.");
      } catch (e) { say("Gagal kirim tugas: " + e.message, true); }
    });
    (async function () {
      try {
        var terakhir = await ctx.store("studio").get("terakhir");
        if (terakhir && terakhir.berkas && hidup) {
          $("st2-nama").value = terakhir.nama || "Aplikasi Saya";
          if (terakhir.template) $("st2-tpl").value = terakhir.template;
          sinkronDeskripsi();
          pasangProyek(terakhir, "Proyek lokal terakhir dimuat.");
          return;
        }
      } catch (e) { /* abaikan */ }
      try {
        if (hidup) pasangProyek(buatProyek(await bongkar(), "compose",
          $("st2-nama").value));
      } catch (e) { if (hidup) say(e.message, true); }
    })();
    return function cleanup() {
      hidup = false;
      var f = $("st2-frame"); if (f) f.srcdoc = "";
    };
  }

  window.ApexMesin2 = window.ApexMesin2 || {};
  window.ApexMesin2.studio = {
    nama: "APEX Studio", ikon: "💻", persen: 48, mount: mount,
    _uji: { META: META, bongkar: bongkar, buatProyek: buatProyek,
      lint: lint, dokumenPratinjau: dokumenPratinjau,
      paketDariNama: paketDariNama, pathAman: pathAman }
  };
})();
