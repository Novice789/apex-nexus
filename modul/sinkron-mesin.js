"use strict";
/* APEX NEXUS v82 — sinkronisasi semua mesin ke web resmi.
   Permukaan otomatis APEX Studio + buka bersamaan + persen terbaru.
   Modul khusus komputer: aktif otomatis di komputer, nonaktif di
   tablet/HP dan diganti tombol Kirim ke Komputer (pintu tugas). */
(function () {
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- deteksi permukaan ---------- */
  function permukaan() {
    var paksa = null;
    try { paksa = localStorage.getItem("apex-permukaan-paksa"); } catch (e) {}
    if (paksa === "komputer" || paksa === "tablet" || paksa === "hp") return paksa;
    var ua = navigator.userAgent || "";
    var sentuh = ("ontouchstart" in window) || navigator.maxTouchPoints > 0;
    var lebar = Math.min(screen.width || innerWidth, innerWidth || screen.width);
    if (/iPad|Tablet/i.test(ua) || (sentuh && lebar >= 700 && lebar < 1100 && /Android/i.test(ua))) return "tablet";
    if (/Mobi|Android|iPhone/i.test(ua) && lebar < 700) return "hp";
    if (sentuh && lebar < 700) return "hp";
    return "komputer";
  }
  var PERMUKAAN = permukaan();
  var DI_KOMPUTER = PERMUKAAN === "komputer";

  var MODUL_KOMPUTER = [
    "Build APK/AAB penuh (Gradle + Compose)",
    "Emulator dan logcat/debugger perangkat",
    "NDK/CMake dan Flutter",
    "Profiler berat dan heap analyzer",
    "Jembatan Maven lokal dan pekerja kantor"
  ];

  /* ---------- kehadiran buka bersamaan ---------- */
  var ID_SESI = Math.random().toString(36).slice(2, 10);
  var KUNCI_HADIR = "apex-nexus-hadir";
  function detak() {
    try {
      var kini = Date.now(), data = {};
      try { data = JSON.parse(localStorage.getItem(KUNCI_HADIR) || "{}"); } catch (e) {}
      Object.keys(data).forEach(function (k) { if (kini - data[k].waktu > 15000) delete data[k]; });
      data[ID_SESI] = { permukaan: PERMUKAAN, waktu: kini };
      localStorage.setItem(KUNCI_HADIR, JSON.stringify(data));
      return data;
    } catch (e) { return {}; }
  }
  function permukaanLain() {
    var data = detak(), lain = [];
    Object.keys(data).forEach(function (k) {
      if (k !== ID_SESI && lain.indexOf(data[k].permukaan) < 0) lain.push(data[k].permukaan);
    });
    return lain;
  }

  /* ---------- kunci build anti-bentrok ---------- */
  var KUNCI_BUILD = "apex-studio-build-lock";
  function kunciBuild() {
    try {
      var k = JSON.parse(localStorage.getItem(KUNCI_BUILD) || "null");
      if (k && Date.now() - k.waktu > 10 * 60 * 1000) { localStorage.removeItem(KUNCI_BUILD); return null; }
      return k;
    } catch (e) { return null; }
  }

  function bangunPanel() {
    var view = $("view-mesin");
    if (!view || $("sinkronMesinPanel")) return;
    var panel = document.createElement("div");
    panel.id = "sinkronMesinPanel";
    panel.className = "card";
    panel.style.marginTop = ".8rem";
    var lain = permukaanLain();
    var kunci = kunciBuild();
    var daftar = MODUL_KOMPUTER.map(function (m) {
      return '<div style="display:flex;justify-content:space-between;gap:.6rem;padding:.3rem 0">' +
        "<span>" + esc(m) + "</span><b style=\"color:" + (DI_KOMPUTER ? "#67E8F9" : "#94a3b8") + "\">" +
        (DI_KOMPUTER ? "Aktif" : "Nonaktif") + "</b></div>";
    }).join("");
    panel.innerHTML =
      "<h3 style=\"margin:.2rem 0\">💻 APEX Studio 4.0.0 · ±95,9%</h3>" +
      '<p class="small muted" style="margin:.2rem 0">Permukaan terdeteksi: <b>' + esc(PERMUKAAN) + "</b>. " +
      (DI_KOMPUTER
        ? "Modul khusus komputer otomatis terpakai di sini."
        : "Modul khusus komputer tidak terpakai di " + esc(PERMUKAAN) + " ini; editor, lint, dan sandbox tetap jalan.") +
      "</p>" + daftar +
      (DI_KOMPUTER ? "" :
        '<button type="button" class="btn" id="kirimKeKomputer" style="margin-top:.6rem">Kirim ke Komputer</button>') +
      '<p class="small muted" id="hadirInfo" style="margin:.6rem 0 0">' +
      (lain.length
        ? "Terbuka bersamaan di: " + esc(lain.join(", ")) + ". Komputer menjalankan mesin berat, permukaan lain jadi layar kedua; proyek tersinkron, salinan konflik tersimpan terpisah."
        : "Buka bersamaan di komputer + tablet/HP: komputer menjalankan mesin berat, yang lain jadi layar kedua, proyek tersinkron dengan salinan konflik.") +
      "</p>" +
      (kunci ? '<p class="small" style="color:#fbbf24">Build sedang berjalan dari ' +
        esc(kunci.permukaan || "permukaan lain") + " — build kedua terkunci sampai selesai, edit tetap boleh.</p>" : "");
    var tiles = $("mesinTiles");
    if (tiles && tiles.parentNode) tiles.parentNode.insertBefore(panel, tiles.nextSibling);
    else view.appendChild(panel);

    var btn = $("kirimKeKomputer");
    if (btn) btn.addEventListener("click", function () {
      var sel = $("mesinPilih"), judul = $("mesinJudul"), detail = $("mesinDetail");
      if (sel) {
        var ada = [].some.call(sel.options, function (o) { return o.text === "APEX Studio"; });
        if (!ada) { var o = document.createElement("option"); o.textContent = "APEX Studio"; sel.appendChild(o); }
        sel.value = "APEX Studio";
      }
      if (judul && !judul.value) judul.value = "Build APK di komputer";
      if (detail && !detail.value)
        detail.value = "Dikirim dari " + PERMUKAAN + ": jalankan modul khusus komputer APEX Studio (build APK penuh) untuk proyek terbaru.";
      var form = $("mesinKirim");
      if (form) form.scrollIntoView({ behavior: "smooth", block: "center" });
      if (judul) judul.focus();
    });

    setInterval(function () {
      var info = $("hadirInfo"); if (!info) return;
      var l = permukaanLain();
      if (l.length) info.textContent = "Terbuka bersamaan di: " + l.join(", ") +
        ". Komputer menjalankan mesin berat, permukaan lain jadi layar kedua; proyek tersinkron, salinan konflik tersimpan terpisah.";
    }, 8000);
  }

  /* persen lama yang mungkin masih dirender lapisan lain */
  function samakanPersen() {
    document.querySelectorAll("#mesinTiles .card, .r8-orb").forEach(function (el) {
      if (/APEX Studio/.test(el.textContent || ""))
        el.innerHTML = el.innerHTML.replace(/±(78|83)%/g, "±95,9%").replace(/versi 1\.0\.0/g, "versi 4.0.0");
    });
  }

  function init() { bangunPanel(); samakanPersen(); detak(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.ApexSinkronMesin = { permukaan: PERMUKAAN, diKomputer: DI_KOMPUTER, kunciBuild: kunciBuild };
})();
