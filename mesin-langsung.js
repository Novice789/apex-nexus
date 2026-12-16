/* APEX NEXUS — Mesin Langsung (update 2026-12-16)
   Mesin ringan berjalan nyata di browser: Design, Animasi, Pemindai,
   Chatbot pengetahuan, App Builder (editor/pratinjau/ekspor), APEX Studio
   (editor/template/lint/ekspor). Injection tetap pintu tugas; di sini hanya
   cek ringan (hash + daftar isi ZIP/APK). Tidak ada rahasia di file ini.
   Modul dirender malas: panel dibuat saat tombol mesin diketuk, dan mesin
   OCR hanya diunduh saat tombol OCR ditekan. */
(function () {
"use strict";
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
async function saveArchive(title, conclusion) {
  if (typeof window.api !== "function") throw new Error("Sesi belum siap.");
  await window.api("/rest/v1/apex_archives", {
    method: "POST", body: { title: title, conclusion: conclusion }
  });
}
/* ZIP tanpa kompresi (stored) untuk ekspor proyek kecil. */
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
    var name = enc.encode(f.name), data = enc.encode(f.text), crc = crc32(data);
    var head = new DataView(new ArrayBuffer(30));
    head.setUint32(0, 0x04034b50, true); head.setUint16(4, 20, true);
    head.setUint16(8, 0, true); head.setUint32(14, crc, true);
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

/* ---------- Login minimal + petunjuk VN sekali tekan ---------- */
function patchLogin() {
  var auth = $("screen-auth"); if (!auth) return;
  auth.querySelectorAll(".muted.small").forEach(function (el) {
    if (/Login privat|Baru pertama kali/.test(el.textContent)) el.remove();
  });
  auth.querySelectorAll(".card").forEach(function (el) {
    if (/Aturan main:/.test(el.textContent)) el.remove();
  });
  var email = $("email"), pass = $("password");
  if (email) email.placeholder = "Email";
  if (pass) {
    pass.placeholder = "Kata sandi";
    if (!$("passEye")) {
      var wrap = document.createElement("div");
      wrap.style.cssText = "position:relative";
      pass.parentNode.insertBefore(wrap, pass); wrap.appendChild(pass);
      pass.style.paddingRight = "3rem";
      var eye = document.createElement("button");
      eye.id = "passEye"; eye.type = "button"; eye.textContent = "👁";
      eye.setAttribute("aria-label", "Tampilkan kata sandi");
      eye.style.cssText = "position:absolute;right:.4rem;top:50%;transform:translateY(-50%);" +
        "background:transparent;border:0;font-size:1.15rem;cursor:pointer;padding:.3rem";
      eye.addEventListener("click", function () {
        var show = pass.type === "password";
        pass.type = show ? "text" : "password";
        eye.textContent = show ? "🙈" : "👁";
        eye.setAttribute("aria-label", show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");
        pass.focus();
      });
      wrap.appendChild(eye);
    }
  }
}
function patchVn() {
  var btn = $("vnBtn"); if (!btn || $("vnHint")) return;
  btn.title = "Ketuk untuk merekam, ketuk lagi untuk mengirim";
  btn.setAttribute("aria-label", "VN: ketuk untuk merekam, ketuk lagi untuk mengirim");
  var hint = document.createElement("div");
  hint.id = "vnHint"; hint.className = "small muted";
  hint.style.cssText = "padding:.15rem .4rem 0";
  hint.textContent = "VN sekali tekan: ketuk VN untuk merekam, ketuk lagi untuk mengirim. Transkrip otomatis bila browser mendukung.";
  var form = $("composer");
  if (form && form.parentNode) form.parentNode.insertBefore(hint, form.nextSibling);
}

/* ---------- Kerangka panel mesin langsung ---------- */
var PANELS = {};
function field(label, inner) {
  return '<label>' + esc(label) + '</label>' + inner;
}
function statusEl(panel) {
  var s = panel.querySelector("[data-status]");
  return function (msg, isErr) {
    if (s) { s.textContent = msg; s.className = isErr ? "err small" : "ok small"; }
  };
}
function buildShell() {
  var view = $("view-mesin"); if (!view || $("mesinLangsung")) return;
  var box = document.createElement("div");
  box.id = "mesinLangsung"; box.className = "card";
  box.innerHTML =
    '<h3 style="margin-top:0">▶️ Mesin Langsung di APEX NEXUS</h3>' +
    '<p class="small muted">Mesin ringan di bawah ini benar-benar jalan di browser ini. ' +
    'Yang berat tetap lewat pintu tugas: bangun APK/AAB, model AI besar, render panjang, ' +
    'dan audit Injection penuh.</p>' +
    '<div id="mlButtons" style="display:flex;flex-wrap:wrap;gap:.45rem"></div>' +
    '<div id="mlPanel" style="margin-top:.8rem"></div>';
  var tiles = $("mesinTiles");
  if (tiles && tiles.parentNode) tiles.parentNode.insertBefore(box, tiles);
  else view.appendChild(box);
  var defs = [
    ["design", "🎨 Design"], ["animasi", "🎞️ Animasi"], ["pemindai", "🔎 Pemindai"],
    ["chatbot", "🤖 Chatbot"], ["appbuilder", "🏗️ App Builder"],
    ["studio", "💻 APEX Studio"], ["injection", "💉 Injection cek ringan"],
    ["induk", "🕹️ Mesin Induk"]
  ];
  var btns = $("mlButtons");
  defs.forEach(function (d) {
    var b = document.createElement("button");
    b.className = "btn ghost small"; b.type = "button"; b.textContent = d[1];
    b.addEventListener("click", function () { openPanel(d[0]); });
    btns.appendChild(b);
  });
}
function openPanel(name) {
  var panel = $("mlPanel"); if (!panel) return;
  if (window.__mlCleanup) { try { window.__mlCleanup(); } catch (e) {} window.__mlCleanup = null; }
  panel.innerHTML = "";
  if (PANELS[name]) PANELS[name](panel);
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ---------- Design ---------- */
PANELS.design = function (panel) {
  panel.innerHTML =
    field("Template", '<select id="dsTpl"><option>Poster</option>' +
      '<option>Postingan Instagram</option><option>Logo Lingkaran Ganda</option></select>') +
    field("Judul", '<input id="dsTitle" value="APEX NEXUS">') +
    field("Subjudul", '<input id="dsSub" value="Kantor privat berempat">') +
    '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:.5rem">' +
    field("Latar", '<input id="dsBg" type="color" value="#050b1e">') +
    field("Teks", '<input id="dsFg" type="color" value="#eaf6ff">') +
    field("Aksen", '<input id="dsAc" type="color" value="#22d3ee">') + "</div>" +
    '<canvas id="dsCanvas" width="1080" height="1080" ' +
    'style="width:100%;max-width:420px;border-radius:1rem;margin-top:.7rem;display:block"></canvas>' +
    '<div class="row" style="margin-top:.6rem;display:flex;gap:.5rem;flex-wrap:wrap">' +
    '<button class="btn small" id="dsDraw">Gambar ulang</button>' +
    '<button class="btn small" id="dsPng">Unduh PNG</button>' +
    '<button class="btn ghost small" id="dsSave">Simpan ke Gudang Arsip</button></div>' +
    '<p data-status class="small"></p>';
  var say = statusEl(panel), cv = $("dsCanvas"), ctx = cv.getContext("2d");
  function draw() {
    var tpl = $("dsTpl").value, title = $("dsTitle").value || "APEX NEXUS",
      sub = $("dsSub").value || "", bg = $("dsBg").value,
      fg = $("dsFg").value, ac = $("dsAc").value;
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1080);
    var grad = ctx.createRadialGradient(540, 360, 60, 540, 360, 760);
    grad.addColorStop(0, ac + "55"); grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 1080, 1080);
    ctx.strokeStyle = ac; ctx.lineWidth = 10;
    if (tpl === "Logo Lingkaran Ganda") {
      ctx.beginPath(); ctx.arc(450, 470, 230, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#8b5cf6";
      ctx.beginPath(); ctx.arc(630, 470, 230, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.strokeRect(48, 48, 984, 984);
      ctx.beginPath(); ctx.arc(540, 380, 130, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#8b5cf6";
      ctx.beginPath(); ctx.arc(640, 380, 130, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = fg; ctx.textAlign = "center";
    ctx.font = "800 92px Inter, system-ui, sans-serif";
    var words = title.split(" "), line = "", lines = [];
    words.forEach(function (w) {
      if ((line + " " + w).trim().length > 14) { lines.push(line.trim()); line = w; }
      else line += " " + w;
    });
    if (line.trim()) lines.push(line.trim());
    lines.slice(0, 3).forEach(function (l, i) { ctx.fillText(l, 540, 720 + i * 100); });
    ctx.font = "500 44px Inter, system-ui, sans-serif"; ctx.globalAlpha = .85;
    ctx.fillText(sub, 540, 720 + Math.min(lines.length, 3) * 100 + 30);
    ctx.globalAlpha = 1;
  }
  var drawQueued = false;
  function drawThrottled() {
    if (drawQueued) return; drawQueued = true;
    requestAnimationFrame(function () { drawQueued = false; if (document.body.contains(cv)) draw(); });
  }
  ["dsTpl", "dsTitle", "dsSub", "dsBg", "dsFg", "dsAc"].forEach(function (id) {
    $(id).addEventListener("input", drawThrottled);
  });
  $("dsDraw").addEventListener("click", draw);
  $("dsPng").addEventListener("click", function () {
    cv.toBlob(function (b) { download(b, "desain-apex.png"); say("PNG terunduh."); }, "image/png");
  });
  $("dsSave").addEventListener("click", async function () {
    try {
      await saveArchive("Design langsung — " + $("dsTitle").value,
        "Template " + $("dsTpl").value + ", judul \"" + $("dsTitle").value +
        "\", subjudul \"" + $("dsSub").value + "\", warna latar " + $("dsBg").value +
        ", teks " + $("dsFg").value + ", aksen " + $("dsAc").value +
        ". PNG diunduh dari browser; pengaturan ini cukup untuk menggambar ulang.");
      say("Tersimpan ke Gudang Arsip.");
    } catch (e) { say("Gagal simpan: " + e.message, true); }
  });
  draw();
};

/* ---------- Animasi ---------- */
PANELS.animasi = function (panel) {
  panel.innerHTML =
    field("Preset", '<select id="anTpl"><option>Orbit Lingkaran</option>' +
      '<option>Gelombang</option><option>Partikel Naik</option><option>Teks Meluncur</option></select>') +
    field("Teks", '<input id="anText" value="APEX NEXUS">') +
    '<canvas id="anCanvas" width="720" height="720" ' +
    'style="width:100%;max-width:380px;border-radius:1rem;margin-top:.7rem;display:block;background:#050b1e"></canvas>' +
    '<div style="margin-top:.6rem;display:flex;gap:.5rem;flex-wrap:wrap">' +
    '<button class="btn small" id="anPlay">▶ Putar</button>' +
    '<button class="btn small" id="anRec">Rekam WebM 3 detik</button>' +
    '<button class="btn ghost small" id="anCss">Unduh CSS preset</button></div>' +
    '<p data-status class="small"></p>';
  var say = statusEl(panel), cv = $("anCanvas"), ctx = cv.getContext("2d"),
    raf = null, t0 = 0;
  var particles = [];
  for (var i = 0; i < 70; i++) particles.push({
    x: Math.random() * 720, y: Math.random() * 720,
    r: 2 + Math.random() * 5, s: .4 + Math.random() * 1.4
  });
  function frame(ts) {
    if (!document.body.contains(cv)) { raf = null; return; }
    if (!t0) t0 = ts;
    var tplEl = $("anTpl"), textEl = $("anText");
    if (!tplEl || !textEl) { raf = null; return; }
    var t = (ts - t0) / 1000, tpl = tplEl.value, text = textEl.value || "APEX";
    ctx.fillStyle = "#050b1e"; ctx.fillRect(0, 0, 720, 720);
    if (tpl === "Orbit Lingkaran") {
      ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(320, 320, 150, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#8b5cf6";
      ctx.beginPath(); ctx.arc(420, 320, 150, 0, Math.PI * 2); ctx.stroke();
      for (var j = 0; j < 3; j++) {
        var a = t * 1.6 + j * (Math.PI * 2 / 3);
        ctx.fillStyle = "#f5c542";
        ctx.beginPath();
        ctx.arc(370 + Math.cos(a) * 240, 320 + Math.sin(a) * 240, 16, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (tpl === "Gelombang") {
      for (var w = 0; w < 3; w++) {
        ctx.strokeStyle = ["#22d3ee", "#8b5cf6", "#34ffbe"][w]; ctx.lineWidth = 7;
        ctx.beginPath();
        for (var x = 0; x <= 720; x += 8) {
          var y = 360 + Math.sin(x / 70 + t * 3 + w) * (60 + w * 34);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (tpl === "Partikel Naik") {
      particles.forEach(function (p) {
        p.y -= p.s; if (p.y < -10) { p.y = 730; p.x = Math.random() * 720; }
        ctx.fillStyle = "#67e8f9"; ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
    } else {
      var x2 = -260 + ((t * 260) % 1240);
      ctx.fillStyle = "#22d3ee"; ctx.fillRect(0, 300, 720, 120);
      ctx.fillStyle = "#050b1e"; ctx.font = "800 64px Inter, system-ui, sans-serif";
      ctx.textAlign = "left"; ctx.fillText(text, x2, 382);
    }
    if (tpl !== "Teks Meluncur") {
      ctx.fillStyle = "#eaf6ff"; ctx.font = "800 54px Inter, system-ui, sans-serif";
      ctx.textAlign = "center"; ctx.fillText(text, 360, 640);
    }
    raf = requestAnimationFrame(frame);
  }
  function play() {
    if (raf) { cancelAnimationFrame(raf); raf = null; t0 = 0; $("anPlay").textContent = "▶ Putar"; }
    else { $("anPlay").textContent = "⏸ Berhenti"; raf = requestAnimationFrame(frame); }
  }
  $("anPlay").addEventListener("click", play);
  $("anRec").addEventListener("click", function () {
    if (!cv.captureStream || !window.MediaRecorder) {
      say("Browser ini tidak mendukung rekam kanvas.", true); return;
    }
    if (this.disabled) return;
    this.disabled = true;
    var btnRec = this;
    if (!raf) play();
    var chunks = [], rec;
    try {
      rec = new MediaRecorder(cv.captureStream(30),
        MediaRecorder.isTypeSupported("video/webm") ? { mimeType: "video/webm" } : undefined);
    } catch (e) { btnRec.disabled = false; say("Rekam gagal: " + e.message, true); return; }
    rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
    rec.onstop = function () {
      btnRec.disabled = false;
      download(new Blob(chunks, { type: rec.mimeType || "video/webm" }), "animasi-apex.webm");
      say("WebM 3 detik terunduh.");
    };
    rec.start(); say("Merekam 3 detik…");
    setTimeout(function () { rec.stop(); }, 3000);
  });
  window.__mlCleanup = function () {
    if (raf) { cancelAnimationFrame(raf); raf = null; t0 = 0; }
  };
  $("anCss").addEventListener("click", function () {
    downloadText("/* Preset " + $("anTpl").value + " — APEX NEXUS */\n" +
      ".apex-anim{animation:apexAnim 2.4s ease-in-out infinite alternate}\n" +
      "@keyframes apexAnim{from{transform:translateY(0) scale(1)}" +
      "to{transform:translateY(-14px) scale(1.04)}}\n", "preset-animasi.css", "text/css");
    say("CSS preset terunduh.");
  });
  play();
};

/* ---------- Pemindai ---------- */
PANELS.pemindai = function (panel) {
  panel.innerHTML =
    '<p class="small muted">Foto dokumen dari kamera/galeri, lalu OCR Indonesia, Inggris, ' +
    'atau Arab langsung di browser. Mesin OCR diunduh sekali saat tombol OCR pertama ditekan ' +
    '(unduhan pertama bisa besar, terutama Arab). Tulisan tangan bebas tidak andal.</p>' +
    field("Foto dokumen", '<input id="scFile" type="file" accept="image/*">') +
    field("Bahasa OCR", '<select id="scLang"><option value="ind">Indonesia</option>' +
      '<option value="eng">Inggris</option><option value="ara">Arab</option>' +
      '<option value="ind+eng">Indonesia + Inggris</option></select>') +
    '<img id="scImg" alt="" style="width:100%;max-width:420px;border-radius:1rem;margin-top:.7rem;display:none">' +
    '<div style="margin-top:.6rem;display:flex;gap:.5rem;flex-wrap:wrap">' +
    '<button class="btn small" id="scOcr">Jalankan OCR</button>' +
    '<button class="btn ghost small" id="scQr">Baca QR/barcode</button>' +
    '<button class="btn ghost small" id="scTxt">Unduh teks</button>' +
    '<button class="btn ghost small" id="scSave">Simpan ke Gudang Arsip</button></div>' +
    field("Hasil", '<textarea id="scOut" rows="8" dir="auto" placeholder="Hasil OCR / QR muncul di sini"></textarea>') +
    '<p data-status class="small"></p>';
  var say = statusEl(panel), file = null;
  $("scFile").addEventListener("change", function () {
    file = this.files && this.files[0];
    if (!file) return;
    var img = $("scImg"); img.src = URL.createObjectURL(file); img.style.display = "block";
    say("Foto siap: " + file.name);
  });
  function loadTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
      s.onload = function () { resolve(window.Tesseract); };
      s.onerror = function () { reject(new Error("Mesin OCR gagal diunduh. Periksa koneksi.")); };
      document.head.appendChild(s);
    });
  }
  $("scOcr").addEventListener("click", async function () {
    if (!file) { say("Pilih foto dulu.", true); return; }
    this.disabled = true;
    try {
      say("Mengunduh mesin OCR (sekali saja)…");
      var T = await loadTesseract();
      say("Membaca teks…");
      var res = await T.recognize(file, $("scLang").value, {
        logger: function (m) {
          if (m.status === "recognizing text")
            say("Membaca teks… " + Math.round(m.progress * 100) + "%");
        }
      });
      $("scOut").value = (res.data.text || "").trim();
      say($("scOut").value ? "OCR selesai." : "Tidak ada teks terbaca.", !$("scOut").value);
    } catch (e) { say("OCR gagal: " + e.message, true); }
    this.disabled = false;
  });
  $("scQr").addEventListener("click", async function () {
    if (!file) { say("Pilih foto dulu.", true); return; }
    if (!("BarcodeDetector" in window)) {
      say("Browser ini tidak punya pembaca QR bawaan. Pakai OCR atau mesin Pemindai mandiri.", true);
      return;
    }
    try {
      var bmp = await createImageBitmap(file);
      var codes = await new BarcodeDetector().detect(bmp);
      $("scOut").value = codes.map(function (c) { return c.rawValue; }).join("\n");
      say(codes.length ? "QR/barcode terbaca." : "Tidak ada QR/barcode di foto itu.", !codes.length);
    } catch (e) { say("Gagal baca QR: " + e.message, true); }
  });
  $("scTxt").addEventListener("click", function () {
    downloadText($("scOut").value, "hasil-pindai.txt"); say("Teks terunduh.");
  });
  $("scSave").addEventListener("click", async function () {
    if (!$("scOut").value.trim()) { say("Hasil masih kosong.", true); return; }
    try {
      await saveArchive("Hasil Pemindai langsung", $("scOut").value.slice(0, 8000));
      say("Tersimpan ke Gudang Arsip.");
    } catch (e) { say("Gagal simpan: " + e.message, true); }
  });
};

/* ---------- Chatbot pengetahuan ---------- */
var KB_BAWAAN = [
  { judul: "APEX NEXUS", teks: "APEX NEXUS adalah kantor privat berempat: BRO atau Head master Kamal memberi perintah, SYLUS koordinator, NOMU GitHub dan teknis, MORGAN riset, MAESTRO kepala proyek, TikTok PLAN A, dan mesin Injection. Web resmi di GitHub Pages, data di Supabase." },
  { judul: "Mesin langsung", teks: "Di layar Mesin, mesin ringan jalan langsung di browser: Design, Animasi, Pemindai OCR, Chatbot pengetahuan, App Builder editor dan ekspor, APEX Studio editor dan lint. Injection tetap pintu tugas karena alat beratnya butuh komputer. Bangun APK dan model AI besar juga lewat pintu tugas atau komputer kantor." },
  { judul: "VN sekali tekan", teks: "Di Ruang Chat, ketuk tombol VN sekali untuk mulai merekam, ketuk lagi untuk selesai dan terkirim. Transkrip otomatis bahasa Indonesia disertakan bila Web Speech API tersedia di browser; bila tidak, pesan VN tetap terkirim dengan penanda jujur." },
  { judul: "PLAN A TikTok", teks: "PLAN A: video produk 5 detik dari Google Flow 720p memakai opsi 15 kredit, dibuat versi 15 detik diputar tiga kali, musik pre-mix berbeda tiap video dengan suara utama di atas, keranjang kuning harus produk persis tanpa pengganti, jadwal 06.00, 11.30, 18.50 WIB, label AI dan pengungkapan komersial menyala, desain dicek terhadap foto produk asli sebelum upload." },
  { judul: "Injection", teks: "Injection adalah alat audit APK dan web milik sendiri atau klien yang meminta. Modulnya Runtime, Statis, Repackaging, Trafik, Web, Pertahanan, Deteksi Backdoor, Hasil Akhir. Serang file dan kode, bukan data orang; nilai rahasia tertanam disamarkan; Runtime dan Trafik hanya dengan akun uji sendiri dan menunggu HP uji fisik." },
  { judul: "Keamanan aplikasi kita", teks: "Checklist keamanan: tidak ada ubah password publik, password minimal 12 karakter, rate-limit dan CAPTCHA adaptif, returnTo hanya jalur relatif, identitas diikat sesi atau JWT, grant database seminimal mungkin, sisa template dibersihkan, tautan bantuan berfungsi, HTTPS dan header keamanan, uji dua akun beda peran sebelum rilis." }
];
function kbLoad() {
  var extra = [];
  try { extra = JSON.parse(localStorage.getItem("apex-kb") || "[]"); } catch (e) {}
  return KB_BAWAAN.concat(extra);
}
function kbAnswer(q) {
  var terms = q.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/)
    .filter(function (w) { return w.length > 2; });
  var best = null, bestScore = 0;
  kbLoad().forEach(function (doc) {
    var hay = (doc.judul + " " + doc.teks).toLowerCase(), score = 0;
    terms.forEach(function (t) {
      var idx = hay.indexOf(t);
      while (idx >= 0) { score += doc.judul.toLowerCase().indexOf(t) >= 0 ? 3 : 1;
        idx = hay.indexOf(t, idx + t.length); }
    });
    if (score > bestScore) { bestScore = score; best = doc; }
  });
  if (!best || bestScore === 0) return null;
  return best;
}
PANELS.chatbot = function (panel) {
  panel.innerHTML =
    '<p class="small muted">Tanya-jawab dari basis pengetahuan di browser ini, dengan sumbernya. ' +
    'Kalau tidak ada di pengetahuan, ia mengaku tidak tahu — tidak mengarang. ' +
    'Model AI besar tetap di komputer kantor.</p>' +
    '<div id="cbLog" style="display:flex;flex-direction:column;gap:.5rem"></div>' +
    field("Pertanyaan", '<input id="cbQ" placeholder="mis. bagaimana cara VN sekali tekan?">') +
    '<button class="btn small" id="cbAsk" style="margin-top:.5rem">Tanya</button>' +
    '<h4>Tambah pengetahuan</h4>' +
    field("Judul", '<input id="cbTitle" placeholder="mis. Jadwal kantor">') +
    field("Isi", '<textarea id="cbText" rows="3" placeholder="tulis fakta yang boleh dijawab chatbot"></textarea>') +
    '<button class="btn ghost small" id="cbAdd" style="margin-top:.5rem">Simpan pengetahuan di browser ini</button>' +
    '<p data-status class="small"></p>';
  var say = statusEl(panel);
  function bubble(who, text) {
    var d = document.createElement("div");
    d.className = "card"; d.style.margin = "0";
    d.innerHTML = "<b>" + esc(who) + "</b><div>" + esc(text) + "</div>";
    $("cbLog").appendChild(d);
  }
  bubble("Chatbot", "Siap. Tanyakan soal APEX NEXUS, mesin, PLAN A, Injection, atau keamanan.");
  function ask() {
    var q = $("cbQ").value.trim(); if (!q) return;
    $("cbQ").value = ""; bubble("Kamu", q);
    var hit = kbAnswer(q);
    if (hit) bubble("Chatbot", hit.teks + " (Sumber: " + hit.judul + ")");
    else bubble("Chatbot", "Saya tidak tahu — itu belum ada di basis pengetahuan saya. " +
      "Tambahkan lewat formulir di bawah, atau tanyakan ke kepala yang bertugas.");
  }
  $("cbAsk").addEventListener("click", ask);
  $("cbQ").addEventListener("keydown", function (e) { if (e.key === "Enter") ask(); });
  $("cbAdd").addEventListener("click", function () {
    var t = $("cbTitle").value.trim(), x = $("cbText").value.trim();
    if (!t || !x) { say("Judul dan isi wajib diisi.", true); return; }
    var extra = [];
    try { extra = JSON.parse(localStorage.getItem("apex-kb") || "[]"); } catch (e) {}
    extra.push({ judul: t, teks: x });
    localStorage.setItem("apex-kb", JSON.stringify(extra));
    $("cbTitle").value = ""; $("cbText").value = "";
    say("Pengetahuan \"" + t + "\" tersimpan di browser ini.");
  });
};

/* ---------- App Builder ---------- */
function appHtml(name, tpl, color) {
  var label = { "Catatan": "catatan", "Katalog Toko": "produk",
    "Booking": "booking", "Daftar Tugas": "tugas" }[tpl] || "item";
  return "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"utf-8\">" +
    "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" +
    "<title>" + esc(name) + "</title><style>body{font-family:system-ui;margin:0;" +
    "background:#f6f7fb;color:#111}header{background:" + color + ";color:#fff;" +
    "padding:1rem}main{max-width:640px;margin:auto;padding:1rem}input,button{" +
    "font:inherit;padding:.7rem;border-radius:.6rem}input{width:70%;border:1px solid #ccc}" +
    "button{background:" + color + ";color:#fff;border:0}.item{background:#fff;" +
    "padding:.8rem;border-radius:.7rem;margin:.5rem 0;display:flex;" +
    "justify-content:space-between}</style></head><body><header><h1>" + esc(name) +
    "</h1><p>" + esc(tpl) + " — jalan offline, data tersimpan di perangkat.</p></header>" +
    "<main><input id=\"t\" placeholder=\"Tambah " + label + "…\"> " +
    "<button id=\"add\">Tambah</button><div id=\"list\"></div></main><script>" +
    "var KEY='app-" + label + "';var data=JSON.parse(localStorage.getItem(KEY)||'[]');" +
    "function esc(s){return String(s).replace(/[&<>\"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]})}"+
    "function render(){list.innerHTML=data.map(function(x,i){return '<div class=item><span>'+" +
    "esc(x)+'</span><button data-i='+i+'>Hapus</button></div>'}).join('')||'<p>Belum ada " + label + ".</p>';" +
    "document.querySelectorAll('[data-i]').forEach(function(b){b.onclick=function(){" +
    "data.splice(+b.dataset.i,1);save()}})}function save(){localStorage.setItem(KEY," +
    "JSON.stringify(data));render()}add.onclick=function(){if(!t.value.trim())return;" +
    "data.push(t.value.trim());t.value='';save()};render();<\/script></body></html>";
}
PANELS.appbuilder = function (panel) {
  panel.innerHTML =
    '<p class="small muted">Editor, pratinjau hidup, dan ekspor aplikasi web satu file yang ' +
    'jalan offline. Bangun APK/AAB tetap lewat pintu tugas atau komputer kantor.</p>' +
    field("Template", '<select id="abTpl"><option>Catatan</option><option>Katalog Toko</option>' +
      '<option>Booking</option><option>Daftar Tugas</option></select>') +
    field("Nama aplikasi", '<input id="abName" value="Aplikasi Saya">') +
    field("Warna utama", '<input id="abColor" type="color" value="#0e7490">') +
    '<iframe id="abFrame" title="Pratinjau aplikasi" sandbox="allow-scripts" ' +
    'style="width:100%;height:380px;border:1px solid var(--line);border-radius:1rem;margin-top:.7rem;background:#fff"></iframe>' +
    '<div style="margin-top:.6rem;display:flex;gap:.5rem;flex-wrap:wrap">' +
    '<button class="btn small" id="abPrev">Perbarui pratinjau</button>' +
    '<button class="btn small" id="abHtml">Unduh aplikasi (.html)</button>' +
    '<button class="btn ghost small" id="abZip">Unduh ZIP proyek</button>' +
    '<button class="btn ghost small" id="abSave">Simpan ke Gudang Arsip</button></div>' +
    '<p data-status class="small"></p>';
  var say = statusEl(panel);
  function current() {
    return appHtml($("abName").value.trim() || "Aplikasi Saya",
      $("abTpl").value, $("abColor").value);
  }
  function preview() { var f = $("abFrame"); if (f) f.srcdoc = current(); }
  var prevTimer = null;
  function previewDebounced() {
    clearTimeout(prevTimer); prevTimer = setTimeout(preview, 350);
  }
  ["abTpl", "abName", "abColor"].forEach(function (id) {
    $(id).addEventListener("input", previewDebounced);
  });
  $("abPrev").addEventListener("click", preview);
  $("abHtml").addEventListener("click", function () {
    downloadText(current(), "aplikasi.html", "text/html;charset=utf-8");
    say("Aplikasi satu file terunduh. Buka di browser HP, jalan offline.");
  });
  $("abZip").addEventListener("click", function () {
    download(zipStore([
      { name: "index.html", text: current() },
      { name: "README.md", text: "# " + $("abName").value + "\n\nTemplate " +
        $("abTpl").value + " dari App Builder APEX NEXUS. Buka index.html di browser.\n" }
    ]), "proyek-aplikasi.zip");
    say("ZIP proyek terunduh.");
  });
  $("abSave").addEventListener("click", async function () {
    try {
      await saveArchive("App Builder langsung — " + $("abName").value,
        "Template " + $("abTpl").value + ", warna " + $("abColor").value +
        ". Aplikasi diekspor sebagai HTML/ZIP dari browser.");
      say("Tersimpan ke Gudang Arsip.");
    } catch (e) { say("Gagal simpan: " + e.message, true); }
  });
  preview();
};

/* ---------- APEX Studio ---------- */
var STUDIO_TPL = {
  "JavaScript": { file: "main.js", code: "// APEX Studio — JavaScript\n" +
    "function sapa(nama) {\n  return 'Halo, ' + nama + '!';\n}\n" +
    "console.log(sapa('Head master'));\n" },
  "Halaman Web": { file: "index.html", code: "<!DOCTYPE html>\n<html lang=\"id\">\n" +
    "<head><meta charset=\"utf-8\"><title>Halaman Saya</title></head>\n" +
    "<body><h1>Halo APEX</h1><p>Edit saya di APEX Studio.</p></body>\n</html>\n" },
  "Python": { file: "main.py", code: "# APEX Studio — Python\n" +
    "def sapa(nama):\n    return f'Halo, {nama}!'\n\nprint(sapa('Head master'))\n" },
  "Kotlin Android": { file: "MainActivity.kt", code: "package com.apex.studio\n\n" +
    "import android.os.Bundle\nimport androidx.activity.ComponentActivity\n" +
    "import androidx.activity.compose.setContent\nimport androidx.compose.material3.Text\n\n" +
    "class MainActivity : ComponentActivity() {\n" +
    "    override fun onCreate(savedInstanceState: Bundle?) {\n" +
    "        super.onCreate(savedInstanceState)\n" +
    "        setContent { Text(\"Halo APEX\") }\n    }\n}\n" }
};
PANELS.studio = function (panel) {
  panel.innerHTML =
    '<p class="small muted">Editor, template, lint, jalankan JavaScript/web di kotak pasir, ' +
    'dan ekspor ZIP langsung di browser. Build APK/AAB, debugger, dan emulator tetap ' +
    'komputer kantor atau pintu tugas.</p>' +
    field("Template", '<select id="stTpl">' + Object.keys(STUDIO_TPL).map(function (k) {
      return "<option>" + esc(k) + "</option>"; }).join("") + "</select>") +
    field("Kode", '<textarea id="stCode" rows="14" spellcheck="false" ' +
      'style="font-family:ui-monospace,monospace;font-size:.85rem"></textarea>') +
    '<div style="margin-top:.6rem;display:flex;gap:.5rem;flex-wrap:wrap">' +
    '<button class="btn small" id="stLint">Lint / periksa</button>' +
    '<button class="btn small" id="stRun">Jalankan (JS/web)</button>' +
    '<button class="btn ghost small" id="stZip">Unduh ZIP proyek</button>' +
    '<button class="btn ghost small" id="stTask">Minta build APK lewat tugas</button></div>' +
    '<pre id="stOut" class="small" style="white-space:pre-wrap;background:rgba(127,127,127,.12);' +
    'border-radius:.7rem;padding:.7rem;min-height:3rem"></pre>' +
    '<iframe id="stFrame" title="Hasil jalan" sandbox="allow-scripts" ' +
    'style="width:100%;height:220px;border:1px solid var(--line);border-radius:1rem;background:#fff;display:none"></iframe>' +
    '<p data-status class="small"></p>';
  var say = statusEl(panel);
  function load() { $("stCode").value = STUDIO_TPL[$("stTpl").value].code; }
  $("stTpl").addEventListener("change", load); load();
  function lint() {
    var tpl = $("stTpl").value, code = $("stCode").value, problems = [];
    if (tpl === "JavaScript") {
      try { new Function(code); } catch (e) { problems.push("Sintaks JS: " + e.message); }
    } else if (tpl === "Halaman Web") {
      ["<!DOCTYPE html>", "<html", "</html>", "<body", "</body>"].forEach(function (tag) {
        if (code.toLowerCase().indexOf(tag.toLowerCase()) < 0)
          problems.push("Tag hilang: " + tag);
      });
    } else if (tpl === "Python") {
      code.split("\n").forEach(function (line, i) {
        if (/^\t/.test(line)) problems.push("Baris " + (i + 1) + ": tab, pakai spasi.");
        if (/:\s*$/.test(line) === false && /^(def|class|if|for|while)\b/.test(line.trim()))
          problems.push("Baris " + (i + 1) + ": blok tanpa titik dua.");
      });
    } else {
      if (code.indexOf("class MainActivity") < 0) problems.push("MainActivity tidak ditemukan.");
      var open = (code.match(/{/g) || []).length, close = (code.match(/}/g) || []).length;
      if (open !== close) problems.push("Kurung kurawal tidak seimbang: " + open + " buka, " + close + " tutup.");
    }
    if (/\b(password|token|secret)\s*=\s*["'][^"']+["']/i.test(code))
      problems.push("Peringatan: ada nilai mirip rahasia tertulis di kode. Jangan simpan rahasia di kode.");
    return problems;
  }
  $("stLint").addEventListener("click", function () {
    var p = lint();
    $("stOut").textContent = p.length ? p.join("\n") : "Lint bersih. Tidak ada masalah ditemukan.";
    say(p.length ? p.length + " temuan lint." : "Lint bersih.", !!p.length);
  });
  $("stRun").addEventListener("click", function () {
    var tpl = $("stTpl").value, code = $("stCode").value, frame = $("stFrame");
    if (tpl === "JavaScript") {
      frame.style.display = "block";
      frame.srcdoc = "<script>var out=[];console.log=function(){out.push(" +
        "[].join.call(arguments,' '))};window.onerror=function(m){out.push('Error: '+m)};" +
        "try{" + code.replace(/<\/script>/gi, "<\\/script>") +
        "}catch(e){out.push('Error: '+e.message)}" +
        "document.body.innerHTML='<pre>'+out.join('\\n').replace(/</g,'&lt;')+'</pre>';<\/script>";
      say("JavaScript dijalankan di kotak pasir.");
    } else if (tpl === "Halaman Web") {
      frame.style.display = "block"; frame.srcdoc = code;
      say("Halaman web ditampilkan di kotak pasir.");
    } else {
      say(tpl + " tidak dijalankan di browser. Ekspor ZIP atau minta build lewat tugas.", true);
    }
  });
  $("stZip").addEventListener("click", function () {
    var tpl = STUDIO_TPL[$("stTpl").value];
    download(zipStore([
      { name: tpl.file, text: $("stCode").value },
      { name: "README.md", text: "# Proyek APEX Studio\n\nTemplate " + $("stTpl").value +
        ". Build APK/AAB di komputer kantor dengan JDK + Android SDK.\n" }
    ]), "proyek-apex-studio.zip");
    say("ZIP proyek terunduh.");
  });
  $("stTask").addEventListener("click", function () {
    var sel = $("mesinPilih"), judul = $("mesinJudul"), detail = $("mesinDetail");
    if (sel) sel.value = "APEX Studio";
    if (judul) judul.value = "Build APK dari proyek APEX Studio (" + $("stTpl").value + ")";
    if (detail) detail.value = "Kode sudah diekspor sebagai ZIP dari APEX Studio langsung. " +
      "Build di komputer kantor (JDK + Android SDK), hasil kembali ke Papan Tugas.";
    say("Formulir pintu tugas di bawah sudah diisi. Periksa lalu ketuk Kirim tugas ke MAESTRO.");
    if (judul) judul.scrollIntoView({ behavior: "smooth", block: "center" });
  });
};

/* ---------- Injection cek ringan ---------- */
function zipEntries(buf) {
  var view = new DataView(buf), names = [];
  var eocd = -1;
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
    names.push(dec.decode(new Uint8Array(buf, off + 46, nameLen)));
    off += 46 + nameLen + extraLen + commentLen;
  }
  return names;
}
PANELS.injection = function (panel) {
  panel.innerHTML =
    '<p class="small muted">Cek ringan langsung: hash SHA-256 dan daftar isi ZIP/APK di browser, ' +
    'tanpa mengunggah file. Audit penuh (jadx, Frida, MobSF, dan kawan-kawan) tetap mesin ' +
    'Injection lewat layar khusus/pintu tugas. Hanya APK milik kita atau klien yang meminta.</p>' +
    field("File APK/ZIP", '<input id="injFile" type="file" accept=".apk,.zip">') +
    '<div style="margin-top:.6rem;display:flex;gap:.5rem;flex-wrap:wrap">' +
    '<button class="btn small" id="injCheck">Cek ringan</button>' +
    '<button class="btn ghost small" id="injSave">Simpan hasil ke Gudang Arsip</button></div>' +
    '<pre id="injOut" class="small" style="white-space:pre-wrap;background:rgba(127,127,127,.12);' +
    'border-radius:.7rem;padding:.7rem;min-height:3rem"></pre>' +
    '<p data-status class="small"></p>';
  var say = statusEl(panel), last = "";
  $("injCheck").addEventListener("click", async function () {
    var f = $("injFile").files && $("injFile").files[0];
    if (!f) { say("Pilih file dulu.", true); return; }
    this.disabled = true;
    try {
      var buf = await f.arrayBuffer();
      var hash = await crypto.subtle.digest("SHA-256", buf);
      var hex = Array.from(new Uint8Array(hash)).map(function (b) {
        return b.toString(16).padStart(2, "0"); }).join("");
      var names = zipEntries(buf), lines = [
        "File: " + f.name, "Ukuran: " + f.size.toLocaleString("id-ID") + " byte",
        "SHA-256: " + hex
      ];
      if (names) {
        var dex = names.filter(function (n) { return /^classes\d*\.dex$/.test(n); });
        var libs = names.filter(function (n) { return /^lib\/.+\.so$/.test(n); });
        lines.push("Isi ZIP/APK: " + names.length + " entri",
          "AndroidManifest.xml: " + (names.indexOf("AndroidManifest.xml") >= 0 ? "ada" : "tidak ada"),
          "classes.dex: " + dex.length + " berkas",
          "Pustaka native (.so): " + libs.length + " berkas",
          "Contoh entri: " + names.slice(0, 12).join(", "));
      } else lines.push("Bukan ZIP/APK yang terbaca daftar isinya.");
      lines.push("Catatan: ini cek ringan saja, bukan vonis aman. Audit penuh lewat mesin Injection.");
      last = lines.join("\n"); $("injOut").textContent = last;
      say("Cek ringan selesai.");
    } catch (e) { say("Gagal cek: " + e.message, true); }
    this.disabled = false;
  });
  $("injSave").addEventListener("click", async function () {
    if (!last) { say("Jalankan cek ringan dulu.", true); return; }
    try {
      await saveArchive("Injection cek ringan langsung", last);
      say("Tersimpan ke Gudang Arsip.");
    } catch (e) { say("Gagal simpan: " + e.message, true); }
  });
};

/* ---------- Mesin Induk ---------- */
PANELS.induk = function (panel) {
  panel.innerHTML =
    '<p class="small muted">Papan status dan kendali: persen jujur tiap mesin ada di ubin ' +
    'di bawah, tugas mesin terakhir dimuat ulang dari Papan Tugas. Menyalakan panel mesin ' +
    'di komputer kantor hanya lewat VPN pribadi, tidak dari web umum.</p>' +
    '<button class="btn small" id="indukRefresh">Muat ulang status & tugas</button>' +
    '<p data-status class="small"></p>';
  var say = statusEl(panel);
  $("indukRefresh").addEventListener("click", async function () {
    try {
      if (typeof window.loadMesin === "function") await window.loadMesin();
      say("Status dan tugas mesin terakhir dimuat ulang: " +
        new Date().toLocaleTimeString("id-ID") + " WIB.");
    } catch (e) { say("Gagal muat ulang: " + e.message, true); }
  });
};

function init() { patchLogin(); patchVn(); buildShell(); }
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", init);
else init();
/* Diekspor untuk uji otomatis. */
window.ApexMesinLangsung = {
  zipStore: zipStore, zipEntries: zipEntries, kbAnswer: kbAnswer,
  appHtml: appHtml, crc32: crc32
};
})();
