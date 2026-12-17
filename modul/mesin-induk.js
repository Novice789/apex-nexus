"use strict";
/* Mesin Induk di APEX (Fase 2): papan status nyata — antrean apex_jobs semua
   jenis, hitungan per status, kesehatan modul yang termuat di browser ini.
   Kendali mesin asli tetap di komputer kantor; di sini hanya status. */
(function () {
  window.ApexMesin2 = window.ApexMesin2 || {};
  var SEMUA = ["design", "animasi", "pemindai", "chatbot", "appbuilder",
    "studio", "backsound", "injection", "induk"];
  var NAMA = { design: "Design", animasi: "Animasi", pemindai: "Pemindai",
    chatbot: "Chatbot", appbuilder: "App Builder", studio: "APEX Studio",
    backsound: "Backsound", injection: "Injection", induk: "Mesin Induk" };

  /* ---------- logika murni (diuji node) ---------- */
  function hitungStatus(rows) {
    var out = {};
    (rows || []).forEach(function (r) {
      var s = String((r && r.status) || "tanpa-status");
      out[s] = (out[s] || 0) + 1;
    });
    return out;
  }
  function ringkasBaris(r) {
    return {
      jenis: String((r && r.jenis) || "-"),
      judul: String((r && r.judul) || (r && r.jenis) || "-"),
      status: String((r && r.status) || "-"),
      galat: r && r.galat ? String(r.galat) : "",
      waktu: r && r.created_at ? String(r.created_at) : ""
    };
  }
  function kesehatanModul(terdaftar, cadTermuat) {
    var out = SEMUA.map(function (k) {
      return { kunci: k, nama: NAMA[k], termuat: !!(terdaftar && terdaftar[k]) };
    });
    out.push({ kunci: "cad", nama: "APEX CAD", termuat: !!cadTermuat });
    return out;
  }

  function mount(el, ctx) {
    el.innerHTML =
      '<p class="small muted">Antrean kerja kantor dan modul yang termuat di browser ini. ' +
      "Pekerja kantor mengambil kerja berstatus antri, menjalankannya di komputer kantor, " +
      "lalu menulis hasil atau galatnya kembali ke sini.</p>" +
      '<button class="btn small" id="ind2Segar" type="button">Segarkan</button>' +
      '<div id="ind2Hitung" style="margin-top:.6rem"><p class="muted small">Memuat…</p></div>' +
      '<h4 style="margin:.7rem 0 .3rem">Modul</h4><div id="ind2Modul"></div>' +
      '<h4 style="margin:.7rem 0 .3rem">Antrean kerja</h4>' +
      '<div id="ind2Daftar"><p class="muted small">Memuat…</p></div>' +
      '<p data-status class="small"></p>';
    function $(id) { return el.querySelector("#" + id); }
    var hidup = true;

    function gambarModul() {
      var ks = kesehatanModul(window.ApexMesin2, !!window.ApexCAD);
      $("ind2Modul").innerHTML = ks.map(function (m) {
        return '<span class="small" style="display:inline-block;margin:0 .4rem .4rem 0;' +
          "padding:.25rem .6rem;border-radius:999px;background:rgba(127,127,127,.14)\">" +
          (m.termuat ? "● " : "○ ") + ctx.esc(m.nama) +
          (m.termuat ? "" : " (belum dimuat)") + "</span>";
      }).join("");
    }
    async function muat() {
      gambarModul();
      try {
        var rows = await ctx.daftarKerja();
        if (!hidup) return;
        var hit = hitungStatus(rows), kunci = Object.keys(hit).sort();
        $("ind2Hitung").innerHTML = kunci.length
          ? kunci.map(function (s) {
              return '<span class="small" style="display:inline-block;margin:0 .4rem .4rem 0;' +
                "padding:.25rem .6rem;border-radius:999px;background:rgba(127,127,127,.14)\">" +
                ctx.esc(s) + ": <b>" + hit[s] + "</b></span>";
            }).join("")
          : '<p class="muted small">Belum ada kerja terkirim.</p>';
        $("ind2Daftar").innerHTML = rows.length ? rows.map(function (r0) {
          var r = ringkasBaris(r0);
          return '<div class="card" style="margin:.4rem 0"><b>' + ctx.esc(r.judul) + "</b>" +
            '<div class="small muted">' + ctx.esc(r.jenis) + " · " + ctx.esc(r.status) +
            (r.waktu ? " · " + ctx.esc(new Date(r.waktu).toLocaleString("id-ID")) : "") + "</div>" +
            (r.galat ? '<div class="err small">' + ctx.esc(r.galat) + "</div>" : "") + "</div>";
        }).join("") : '<p class="muted small">Antrean kosong.</p>';
        ctx.status(el, "Diperbarui " + new Date().toLocaleTimeString("id-ID") + ".");
      } catch (e) {
        if (!hidup) return;
        $("ind2Hitung").innerHTML = "";
        $("ind2Daftar").innerHTML =
          '<p class="err small">Gagal memuat antrean: ' + ctx.esc(e.message) + "</p>";
        ctx.status(el, "Gagal memuat: " + e.message, true);
      }
    }
    $("ind2Segar").addEventListener("click", muat);
    muat();
    return function () { hidup = false; };
  }

  window.ApexMesin2.induk = {
    nama: "Mesin Induk", ikon: "🕹️", persen: 25, mount: mount,
    _uji: { hitungStatus: hitungStatus, ringkasBaris: ringkasBaris,
      kesehatanModul: kesehatanModul }
  };
})();
