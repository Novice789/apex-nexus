"use strict";
/* Mesin Pemindai di browser (Fase 2 APEX NEXUS).
   Kamera/unggah + sunting gambar (potong/putar/kontras/abu/hitam-
   putih Otsu) di canvas, OCR Tesseract.js dimuat malas dari CDN
   (unduhan pertama: pustaka + data bahasa; sesudah itu cache
   browser), QR/barcode lewat BarcodeDetector bawaan bila ada.
   Ekstraksi terstruktur + klasifikasi isi kode + deteksi aksara
   diport dari ~/workspace/mesin-pemindai (ekstrak.py, kode.py,
   bahasa.py). OCR penuh batch/scanner fisik SANE/eSCL tidak jalan
   di browser: dikirim via ctx.kirimKerja('lainnya'). */
(function () {
  var BAHASA = [
    ["ind", "Indonesia"], ["eng", "Inggris"], ["ara", "Arab"],
    ["msa", "Melayu"], ["jav", "Jawa"], ["sun", "Sunda"],
    ["chi_sim", "Mandarin sederhana"], ["chi_tra", "Mandarin tradisional"],
    ["jpn", "Jepang"], ["kor", "Korea"], ["urd", "Urdu"]
  ];
  var CDN_TESSERACT = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";

  /* ---------- logika murni (port mesin asli) ---------- */
  var BULAN = { januari: 1, februari: 2, maret: 3, april: 4, mei: 5, juni: 6,
    juli: 7, agustus: 8, september: 9, oktober: 10, november: 11, desember: 12,
    jan: 1, feb: 2, mar: 3, apr: 4, jun: 6, jul: 7, agu: 8, sep: 9, okt: 10,
    nov: 11, des: 12, january: 1, february: 2, march: 3, may: 5, june: 6,
    july: 7, august: 8, october: 10, december: 12 };
  function uang(teks) {
    var bersih = String(teks).replace(/[^0-9.,]/g, "");
    if (!bersih) return null;
    if (bersih.indexOf(",") >= 0 && bersih.indexOf(".") >= 0) {
      if (bersih.lastIndexOf(",") > bersih.lastIndexOf("."))
        bersih = bersih.replace(/\./g, "").replace(",", ".");
      else bersih = bersih.replace(/,/g, "");
    } else if (bersih.indexOf(",") >= 0) {
      var bagian = bersih.split(",");
      bersih = bagian[bagian.length - 1].length === 2
        ? bersih.replace(",", ".") : bersih.replace(/,/g, "");
    } else if (bersih.indexOf(".") >= 0 &&
               bersih.split(".").slice(-1)[0].length === 3)
      bersih = bersih.replace(/\./g, "");
    var nilai = parseFloat(bersih);
    return isNaN(nilai) ? null : nilai;
  }
  function unikUrut(arr) {
    var lihat = {}, hasil = [];
    arr.forEach(function (x) { if (!lihat[x]) { lihat[x] = 1; hasil.push(x); } });
    return hasil.sort();
  }
  function ekstrakUmum(teks) {
    teks = String(teks || "");
    var hasil = {}, tanggal = [], m;
    var re1 = /\b(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{2,4})\b/g;
    while ((m = re1.exec(teks))) {
      var d = +m[1], bl = +m[2], y = +m[3];
      if (y < 100) y += 2000;
      if (d >= 1 && d <= 31 && bl >= 1 && bl <= 12)
        tanggal.push(y + "-" + ("0" + bl).slice(-2) + "-" + ("0" + d).slice(-2));
    }
    var re2 = /\b(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})\b/g;
    while ((m = re2.exec(teks))) {
      var bulan = BULAN[m[2].toLowerCase()];
      if (bulan) tanggal.push(m[3] + "-" + ("0" + bulan).slice(-2) + "-" + ("0" + (+m[1])).slice(-2));
    }
    if (tanggal.length) hasil.tanggal = unikUrut(tanggal);
    var email = teks.match(/[\w.+-]+@[\w-]+\.[\w.]+/g);
    if (email) hasil.email = unikUrut(email);
    var url = teks.match(/https?:\/\/[^\s)>]+|www\.[^\s)>]+/g);
    if (url) hasil.url = unikUrut(url);
    var telepon = teks.match(/(?:\+62|62|0)8\d{2}[\s-]?\d{3,4}[\s-]?\d{3,5}\b/g);
    if (telepon) hasil.telepon = unikUrut(telepon.map(function (t) {
      return t.replace(/[\s-]/g, "");
    }));
    var nomorDok = [], re3 = /(?:No\.?|Nomor|Invoice|INV|Ref\.?)\s*[:#]?\s*([A-Z0-9][A-Z0-9/\-]{3,30})/gi;
    while ((m = re3.exec(teks))) nomorDok.push(m[1]);
    if (nomorDok.length) hasil.nomor_dokumen = unikUrut(nomorDok).slice(0, 10);
    var total = null;
    teks.split("\n").forEach(function (baris) {
      if (!/\b(total|grand\s*total|jumlah\s*bayar|bayar)\b/i.test(baris)) return;
      (baris.match(/(?:Rp\.?\s*)?[\d][\d.,]*/g) || []).forEach(function (calon) {
        var nilai = uang(calon);
        if (nilai && nilai >= 100) total = nilai;
      });
    });
    if (total) hasil.total_belanja = total;
    return hasil;
  }
  function ekstrakStruk(teks) {
    var baris = String(teks || "").split("\n")
      .map(function (b) { return b.trim(); }).filter(Boolean);
    var hasil = { toko: baris[0] || "", item: [] };
    var polaItem = /^(.{2,40}?)\s+(\d+)\s*[xX]\s*(?:Rp\.?\s*)?([\d.,]+)(?:\s+(?:Rp\.?\s*)?([\d.,]+))?$/;
    var polaHarga = /^(.{2,40}?)\s+(?:Rp\.?\s*)?([\d.,]{4,})$/;
    baris.slice(1).forEach(function (b) {
      if (/\b(total|subtotal|tunai|kembali|pajak|ppn|diskon|terima kasih)\b/i.test(b)) return;
      var cocok = b.match(polaItem);
      if (cocok) {
        var jumlah = parseInt(cocok[2], 10), harga = uang(cocok[3]);
        hasil.item.push({ nama: cocok[1].trim(), jumlah: jumlah, harga_satuan: harga,
          subtotal: cocok[4] ? uang(cocok[4]) : (harga ? harga * jumlah : null) });
        return;
      }
      cocok = b.match(polaHarga);
      if (cocok && uang(cocok[2]))
        hasil.item.push({ nama: cocok[1].trim(), jumlah: 1,
          harga_satuan: uang(cocok[2]), subtotal: uang(cocok[2]) });
    });
    var umum = ekstrakUmum(teks);
    Object.keys(umum).forEach(function (k) { hasil[k] = umum[k]; });
    return hasil;
  }
  var MEDAN_IDENTITAS = [
    ["nik", /NIK\s*[:.]?\s*(\d{16})/i],
    ["nama", /Nama\s*[:.]?\s*([A-Z][A-Z .']{2,50})/i],
    ["tempat_lahir", /Tempat\/?Tgl\s*Lahir\s*[:.]?\s*([A-Za-z ]+?)[,/]/i],
    ["tanggal_lahir", /Tempat\/?Tgl\s*Lahir\s*[:.]?\s*[A-Za-z ]+?[,/]\s*(\d{2}-\d{2}-\d{4})/i],
    ["jenis_kelamin", /Jenis\s*Kelamin\s*[:.]?\s*(LAKI-LAKI|PEREMPUAN)/i],
    ["golongan_darah", /Gol\.?\s*Darah\s*[:.]?\s*([ABO]{1,2})/i],
    ["alamat", /Alamat\s*[:.]?\s*(.+)/i],
    ["rt_rw", /RT\/RW\s*[:.]?\s*(\d{3}\/\d{3})/i],
    ["kelurahan", /Kel\/?Desa\s*[:.]?\s*([A-Za-z ]+)/i],
    ["kecamatan", /Kecamatan\s*[:.]?\s*([A-Za-z ]+)/i],
    ["agama", /Agama\s*[:.]?\s*([A-Za-z ]+)/i],
    ["status_perkawinan", /Status\s*Perkawinan\s*[:.]?\s*([A-Za-z ]+)/i],
    ["pekerjaan", /Pekerjaan\s*[:.]?\s*([A-Za-z /]+)/i],
    ["kewarganegaraan", /Kewarganegaraan\s*[:.]?\s*([A-Za-z]+)/i],
    ["berlaku_hingga", /Berlaku\s*Hingga\s*[:.]?\s*([\d\-]+|SEUMUR HIDUP)/i]
  ];
  function ekstrakIdentitas(teks) {
    teks = String(teks || "");
    var hasil = {};
    MEDAN_IDENTITAS.forEach(function (pasangan) {
      var cocok = teks.match(pasangan[1]);
      if (cocok) {
        var nilai = cocok[1].replace(/^[ .:]|[ .:]$/g, "").trim();
        if (nilai) hasil[pasangan[0]] = nilai;
      }
    });
    var medan = {};
    teks.split("\n").forEach(function (baris) {
      var cocok = baris.match(/^\s*([A-Za-z][A-Za-z /]{1,30}?)\s*[:]\s*(.+)$/);
      if (cocok) medan[cocok[1].trim().toLowerCase()] = cocok[2].trim();
    });
    if (Object.keys(medan).length) hasil.medan_formulir = medan;
    return hasil;
  }
  function klasifikasiIsi(isi) {
    var teks = String(isi || "").trim(), rendah = teks.toLowerCase();
    if (/^(javascript:|data:|file:|vbscript:)/.test(rendah))
      return { jenis_isi: "skema-berbahaya", aman_dibuka: false,
        catatan: "JANGAN dibuka; skema ini bisa menjalankan kode/membaca berkas lokal." };
    if (rendah.indexOf("wifi:") === 0)
      return { jenis_isi: "wifi", aman_dibuka: false,
        catatan: "Kredensial Wi-Fi; jangan dibagikan." };
    if (/^https?:\/\//.test(rendah))
      return { jenis_isi: "url", aman_dibuka: true, catatan: "Periksa domain sebelum membuka." };
    var jenis = rendah.indexOf("tel:") === 0 ? "telepon"
      : /^(sms:|smsto:)/.test(rendah) ? "sms"
      : rendah.indexOf("mailto:") === 0 ? "email"
      : rendah.indexOf("geo:") === 0 ? "lokasi"
      : rendah.indexOf("begin:vcard") >= 0 ? "kartu-nama"
      : /^\d{8,14}$/.test(teks) ? "nomor-produk" : "teks";
    return { jenis_isi: jenis, aman_dibuka: jenis === "teks",
      catatan: "Isi tidak dibuka otomatis oleh mesin." };
  }
  function deteksiBahasa(teks) {
    teks = String(teks || "");
    function hitung(re) { return (teks.match(re) || []).length; }
    var aksara = {
      hangul: hitung(/[가-힣]/g), kana: hitung(/[぀-ヿ]/g),
      han: hitung(/[一-鿿]/g), arab: hitung(/[؀-ۿ]/g),
      latin: hitung(/[A-Za-zÀ-ɏ]/g), thai: hitung(/[฀-๿]/g),
      devanagari: hitung(/[ऀ-ॿ]/g)
    };
    var skor = {};
    if (aksara.hangul) skor.kor = aksara.hangul * 3;
    if (aksara.kana) skor.jpn = aksara.kana * 3 + aksara.han;
    else if (aksara.han) skor.chi_sim = aksara.han * 3;
    if (aksara.thai) skor.tha = aksara.thai * 3;
    if (aksara.devanagari) skor.hin = aksara.devanagari * 3;
    if (aksara.arab) skor.ara = aksara.arab * 3;
    var kataKhas = {
      ind: ["yang", "dan", "untuk", "dengan", "tidak", "dari", "ini", "adalah", "saya", "pada"],
      eng: ["the", "and", "for", "with", "this", "that", "from", "are", "you", "have"],
      msa: ["kerana", "pejabat", "sudi", "datang", "kami", "terima", "kasih"],
      jav: ["sugeng", "enjing", "matur", "nuwun", "sampun", "rawuh", "kula"],
      sun: ["wilujeng", "enjing", "hatur", "nuhun", "parantos", "sumping", "abdi"]
    };
    var kata = teks.toLowerCase().match(/[a-z]+/g) || [];
    Object.keys(kataKhas).forEach(function (kode) {
      var nilai = kata.filter(function (k) {
        return kataKhas[kode].indexOf(k) >= 0;
      }).length * 3;
      if (nilai) skor[kode] = (skor[kode] || 0) + nilai;
    });
    var utama = "tidak-diketahui", terbaik = 0;
    Object.keys(skor).forEach(function (kode) {
      if (skor[kode] > terbaik) { terbaik = skor[kode]; utama = kode; }
    });
    if (utama === "tidak-diketahui" && aksara.latin) utama = "ind";
    return { bahasa: utama, skor: skor, aksara: aksara };
  }
  /* Ambang Otsu dari histogram abu 0..255 (gambar.py hitam_putih) */
  function otsuAmbang(hist) {
    var total = hist.reduce(function (a, x) { return a + x; }, 0);
    if (!total) return 128;
    var jumlah = 0, i;
    for (i = 0; i < 256; i++) jumlah += i * hist[i];
    var jumlahLatar = 0, bobotLatar = 0, maks = -1, ambang = 128;
    for (i = 0; i < 256; i++) {
      bobotLatar += hist[i];
      if (!bobotLatar) continue;
      var bobotDepan = total - bobotLatar;
      if (!bobotDepan) break;
      jumlahLatar += i * hist[i];
      var rataLatar = jumlahLatar / bobotLatar;
      var rataDepan = (jumlah - jumlahLatar) / bobotDepan;
      var antar = bobotLatar * bobotDepan * Math.pow(rataLatar - rataDepan, 2);
      if (antar > maks) { maks = antar; ambang = i; }
    }
    return ambang;
  }
  function cariRiwayat(riwayat, kata) {
    kata = String(kata || "").trim().toLowerCase();
    if (!kata) return riwayat.slice();
    return riwayat.filter(function (r) {
      return (r.judul + " " + r.teks + " " + (r.bahasa || "")).toLowerCase()
        .indexOf(kata) >= 0;
    });
  }

  /* ---------- UI ---------- */
  function mount(el, ctx) {
    var esc = ctx.esc || function (s) { return String(s == null ? "" : s); };
    el.innerHTML =
      '<div class="card"><h3>🔎 Pemindai</h3>' +
      '<p class="muted small">Foto/unggah dokumen → OCR di HP. OCR butuh unduhan pertama dari CDN (pustaka + data bahasa, beberapa MB); sesudah itu tersimpan cache browser.</p>' +
      '<div style="display:flex;gap:.5rem;flex-wrap:wrap">' +
      '<button class="btn" id="pm2-kamera">📷 Kamera</button>' +
      '<button class="btn ghost" id="pm2-jepret" disabled>Jepret</button>' +
      '<label class="btn ghost" style="cursor:pointer">Unggah gambar' +
      '<input id="pm2-berkas" type="file" accept="image/*" style="display:none"></label></div>' +
      '<video id="pm2-video" playsinline style="width:100%;border-radius:.8rem;display:none;margin-top:.5rem"></video>' +
      '<canvas id="pm2-kanvas" style="width:100%;border-radius:.8rem;display:none;margin-top:.5rem"></canvas>' +
      '<div id="pm2-sunting" style="display:none">' +
      '<label class="small">Potong kiri <span id="pm2-kiri-n">0%</span></label>' +
      '<input id="pm2-kiri" type="range" min="0" max="45" value="0">' +
      '<label class="small">Potong atas <span id="pm2-atas-n">0%</span></label>' +
      '<input id="pm2-atas" type="range" min="0" max="45" value="0">' +
      '<label class="small">Lebar potongan <span id="pm2-lebar-n">100%</span></label>' +
      '<input id="pm2-lebar" type="range" min="20" max="100" value="100">' +
      '<label class="small">Tinggi potongan <span id="pm2-tinggi-n">100%</span></label>' +
      '<input id="pm2-tinggi" type="range" min="20" max="100" value="100">' +
      '<label class="small">Kontras <span id="pm2-kontras-n">100%</span></label>' +
      '<input id="pm2-kontras" type="range" min="50" max="200" value="100">' +
      '<label class="small">Kecerahan <span id="pm2-cerah-n">100%</span></label>' +
      '<input id="pm2-cerah" type="range" min="50" max="160" value="100">' +
      '<div style="display:flex;gap:.5rem;flex-wrap:wrap">' +
      '<button class="btn ghost small" id="pm2-putar">Putar 90°</button>' +
      '<button class="btn ghost small" id="pm2-abu">Abu-abu</button>' +
      '<button class="btn ghost small" id="pm2-hp">Hitam-putih (Otsu)</button>' +
      '<button class="btn ghost small" id="pm2-asli">Gambar asli</button></div></div>' +
      '<p class="small"><b>Bahasa OCR</b></p><div style="display:flex;gap:.7rem;flex-wrap:wrap">' +
      BAHASA.map(function (b) {
        return '<label class="small"><input type="checkbox" class="pm2-bahasa" value="' +
          b[0] + '"' + (b[0] === "ind" || b[0] === "eng" ? " checked" : "") +
          ' style="width:auto"> ' + b[1] + "</label>";
      }).join("") + "</div>" +
      '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.6rem">' +
      '<button class="btn" id="pm2-ocr">Baca teks (OCR)</button>' +
      '<button class="btn ghost" id="pm2-kode">Baca QR/barcode</button></div>' +
      '<p class="small" data-status id="pm2-status"></p>' +
      '<label class="small">Hasil teks (bisa disunting)</label>' +
      '<textarea id="pm2-hasil" rows="8"></textarea>' +
      '<div id="pm2-ekstrak"></div>' +
      '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.5rem">' +
      '<button class="btn ghost small" id="pm2-salin">Salin</button>' +
      '<button class="btn ghost small" id="pm2-txt">Unduh TXT</button>' +
      '<button class="btn ghost small" id="pm2-simpan">Simpan riwayat + sinkron</button>' +
      '<button class="btn ghost small" id="pm2-arsip">Simpan ke Arsip</button>' +
      '<button class="btn ghost small" id="pm2-kantor">OCR penuh / scanner fisik (kantor)</button></div></div>' +
      '<div class="card"><h4>Riwayat pindai (lokal)</h4>' +
      '<input id="pm2-cari" type="search" placeholder="Cari riwayat…">' +
      '<div id="pm2-riwayat"></div></div>';
    function $(id) { return el.querySelector("#" + id); }
    var stream = null, gambarAsli = null, putaran = 0, modeWarna = "warna";
    var riwayat = [];
    function status(pesan, err) {
      var s = $("pm2-status"); s.textContent = pesan || "";
      s.className = err ? "err small" : "ok small";
    }
    function bahasaDipilih() {
      return Array.prototype.map.call(
        el.querySelectorAll(".pm2-bahasa:checked"), function (c) { return c.value; });
    }
    function gambarUlang() {
      if (!gambarAsli) return;
      var kanvas = $("pm2-kanvas"), g = kanvas.getContext("2d");
      var iw = gambarAsli.width, ih = gambarAsli.height;
      var kiri = (+$("pm2-kiri").value) / 100 * iw;
      var atas = (+$("pm2-atas").value) / 100 * ih;
      var lebar = Math.min(iw - kiri, (+$("pm2-lebar").value) / 100 * iw);
      var tinggi = Math.min(ih - atas, (+$("pm2-tinggi").value) / 100 * ih);
      var miring = putaran % 180 !== 0;
      kanvas.width = Math.round(miring ? tinggi : lebar);
      kanvas.height = Math.round(miring ? lebar : tinggi);
      g.save();
      g.translate(kanvas.width / 2, kanvas.height / 2);
      g.rotate(putaran * Math.PI / 180);
      g.filter = "contrast(" + $("pm2-kontras").value + "%) brightness(" +
        $("pm2-cerah").value + "%)" + (modeWarna === "abu" ? " grayscale(1)" : "");
      g.drawImage(gambarAsli, kiri, atas, lebar, tinggi,
        -lebar / 2, -tinggi / 2, lebar, tinggi);
      g.restore();
      if (modeWarna === "hp") {
        var data = g.getImageData(0, 0, kanvas.width, kanvas.height);
        var hist = new Array(256).fill(0), abu = new Uint8Array(kanvas.width * kanvas.height);
        for (var i = 0; i < abu.length; i++) {
          abu[i] = Math.round(0.299 * data.data[i * 4] + 0.587 * data.data[i * 4 + 1] +
            0.114 * data.data[i * 4 + 2]);
          hist[abu[i]]++;
        }
        var ambang = otsuAmbang(hist);
        for (i = 0; i < abu.length; i++) {
          var v = abu[i] > ambang ? 255 : 0;
          data.data[i * 4] = data.data[i * 4 + 1] = data.data[i * 4 + 2] = v;
        }
        g.putImageData(data, 0, 0);
      }
      kanvas.style.display = "block";
      $("pm2-sunting").style.display = "block";
    }
    function muatGambar(sumber) {
      gambarAsli = sumber; putaran = 0; modeWarna = "warna";
      ["pm2-kiri", "pm2-atas"].forEach(function (id) { $(id).value = 0; });
      ["pm2-lebar", "pm2-tinggi", "pm2-kontras", "pm2-cerah"].forEach(function (id) {
        $(id).value = 100;
      });
      gambarUlang();
      status("Gambar siap (" + sumber.width + "×" + sumber.height + "). Atur potongan/kontras lalu OCR.");
    }
    function hentikanKamera() {
      if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
      $("pm2-video").style.display = "none";
      $("pm2-jepret").disabled = true;
    }
    $("pm2-kamera").addEventListener("click", function () {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        status("Kamera tidak tersedia di browser ini; pakai Unggah gambar.", true); return;
      }
      navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }, audio: false
      }).then(function (s) {
        stream = s;
        var video = $("pm2-video");
        video.srcObject = s; video.style.display = "block";
        return video.play();
      }).then(function () {
        $("pm2-jepret").disabled = false;
        status("Kamera hidup. Arahkan ke dokumen lalu Jepret.");
      }).catch(function (e) {
        status("Kamera gagal: " + e.message + " — pakai Unggah gambar.", true);
      });
    });
    $("pm2-jepret").addEventListener("click", function () {
      var video = $("pm2-video");
      var kanvas = document.createElement("canvas");
      kanvas.width = video.videoWidth; kanvas.height = video.videoHeight;
      kanvas.getContext("2d").drawImage(video, 0, 0);
      hentikanKamera();
      muatGambar(kanvas);
    });
    $("pm2-berkas").addEventListener("change", function () {
      var berkas = this.files && this.files[0];
      if (!berkas) return;
      var url = URL.createObjectURL(berkas), img = new Image();
      img.onload = function () { URL.revokeObjectURL(url); muatGambar(img); };
      img.onerror = function () { URL.revokeObjectURL(url); status("Gambar tidak bisa dibaca.", true); };
      img.src = url;
    });
    [["pm2-kiri", "pm2-kiri-n"], ["pm2-atas", "pm2-atas-n"],
     ["pm2-lebar", "pm2-lebar-n"], ["pm2-tinggi", "pm2-tinggi-n"],
     ["pm2-kontras", "pm2-kontras-n"], ["pm2-cerah", "pm2-cerah-n"]
    ].forEach(function (pasangan) {
      $(pasangan[0]).addEventListener("input", function () {
        $(pasangan[1]).textContent = this.value + "%";
        gambarUlang();
      });
    });
    $("pm2-putar").addEventListener("click", function () {
      putaran = (putaran + 90) % 360; gambarUlang();
    });
    $("pm2-abu").addEventListener("click", function () { modeWarna = "abu"; gambarUlang(); });
    $("pm2-hp").addEventListener("click", function () { modeWarna = "hp"; gambarUlang(); });
    $("pm2-asli").addEventListener("click", function () {
      modeWarna = "warna"; putaran = 0;
      ["pm2-kiri", "pm2-atas"].forEach(function (id) { $(id).value = 0; });
      ["pm2-lebar", "pm2-tinggi", "pm2-kontras", "pm2-cerah"].forEach(function (id) {
        $(id).value = 100;
      });
      gambarUlang();
    });
    var tesseractPromise = null;
    function muatTesseract() {
      if (window.Tesseract) return Promise.resolve(window.Tesseract);
      if (!tesseractPromise) tesseractPromise = new Promise(function (res, rej) {
        var s = document.createElement("script");
        s.src = CDN_TESSERACT;
        s.onload = function () { res(window.Tesseract); };
        s.onerror = function () {
          tesseractPromise = null;
          rej(new Error("Gagal mengunduh Tesseract.js dari CDN (perlu internet untuk unduhan pertama)."));
        };
        document.head.appendChild(s);
      });
      return tesseractPromise;
    }
    function tampilEkstrak(teks) {
      var umum = ekstrakUmum(teks), struk = ekstrakStruk(teks);
      var identitas = ekstrakIdentitas(teks), deteksi = deteksiBahasa(teks);
      var baris = ["Bahasa terdeteksi: " + deteksi.bahasa];
      Object.keys(umum).forEach(function (k) {
        baris.push(k + ": " + (Array.isArray(umum[k]) ? umum[k].join(", ") : umum[k]));
      });
      if (struk.item.length) baris.push("Item struk: " + struk.item.map(function (it) {
        return it.nama + " ×" + it.jumlah + " = " + it.subtotal;
      }).join("; "));
      ["nik", "nama", "tanggal_lahir", "jenis_kelamin", "alamat"].forEach(function (k) {
        if (identitas[k]) baris.push(k + ": " + identitas[k]);
      });
      $("pm2-ekstrak").innerHTML = '<p class="small muted" style="white-space:pre-wrap">' +
        esc(baris.join("\n")) + "</p>";
    }
    $("pm2-ocr").addEventListener("click", function () {
      if (!gambarAsli) { status("Foto atau unggah gambar dulu.", true); return; }
      var bahasa = bahasaDipilih();
      if (!bahasa.length) { status("Pilih minimal satu bahasa OCR.", true); return; }
      var tombol = this; tombol.disabled = true;
      status("Memuat OCR (unduhan pertama dari CDN bisa lama)…");
      muatTesseract().then(function (Tesseract) {
        return Tesseract.recognize($("pm2-kanvas"), bahasa.join("+"), {
          logger: function (m) {
            if (m.status === "recognizing text")
              status("OCR " + Math.round(m.progress * 100) + "%…");
            else if (m.status) status("OCR: " + m.status + "…");
          }
        });
      }).then(function (hasil) {
        var teks = (hasil.data.text || "").trim();
        $("pm2-hasil").value = teks;
        tampilEkstrak(teks);
        var yakin = hasil.data.confidence != null
          ? " Keyakinan ±" + Math.round(hasil.data.confidence) + "%." : "";
        status(teks ? "OCR selesai." + yakin + " Periksa & sunting hasilnya."
          : "OCR tidak menemukan teks. Coba kontras/potongan lain.", !teks);
      }).catch(function (e) {
        status("OCR gagal: " + e.message, true);
      }).then(function () { tombol.disabled = false; });
    });
    $("pm2-kode").addEventListener("click", function () {
      if (!gambarAsli) { status("Foto atau unggah gambar dulu.", true); return; }
      if (!("BarcodeDetector" in window)) {
        status("BarcodeDetector tidak ada di browser ini (umumnya Chrome Android). " +
          "OCR tetap bisa; QR penuh lewat komputer kantor.", true);
        return;
      }
      var detektor;
      try {
        detektor = new window.BarcodeDetector({ formats: [
          "qr_code", "ean_13", "ean_8", "upc_a", "upc_e", "code_128",
          "code_39", "code_93", "codabar", "data_matrix", "pdf417", "aztec", "itf"] });
      } catch (e) { detektor = new window.BarcodeDetector(); }
      status("Membaca QR/barcode…");
      detektor.detect($("pm2-kanvas")).then(function (hasil) {
        if (!hasil.length) { status("Tidak ada QR/barcode terbaca.", true); return; }
        var teks = hasil.map(function (h) {
          var kelas = klasifikasiIsi(h.rawValue);
          return "[" + h.format + " · " + kelas.jenis_isi + "] " + h.rawValue +
            "\n" + kelas.catatan;
        }).join("\n\n");
        $("pm2-hasil").value = teks;
        tampilEkstrak(teks);
        status(hasil.length + " kode terbaca. Isi tidak dibuka otomatis.");
      }).catch(function (e) { status("Baca kode gagal: " + e.message, true); });
    });
    $("pm2-hasil").addEventListener("input", function () { tampilEkstrak(this.value); });
    $("pm2-salin").addEventListener("click", function () {
      var teks = $("pm2-hasil").value;
      if (!teks) { status("Belum ada teks.", true); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(teks)
        .then(function () { status("Teks tersalin."); })
        .catch(function (e) { status("Gagal salin: " + e.message, true); });
      else { $("pm2-hasil").select(); document.execCommand("copy"); status("Teks tersalin."); }
    });
    function judulDariTeks(teks) {
      var baris = teks.split("\n").map(function (b) { return b.trim(); }).filter(Boolean);
      return (baris[0] || "Pindai").slice(0, 60);
    }
    $("pm2-txt").addEventListener("click", function () {
      var teks = $("pm2-hasil").value.trim();
      if (!teks) { status("Belum ada teks.", true); return; }
      ctx.downloadText(teks, "pindai-" + Date.now() + ".txt", "text/plain");
      status("TXT diunduh.");
    });
    function tampilRiwayat() {
      var daftar = cariRiwayat(riwayat, $("pm2-cari").value).slice().reverse();
      $("pm2-riwayat").innerHTML = daftar.length ? daftar.map(function (r) {
        return '<p class="small"><button class="btn ghost small pm2-buka" data-id="' +
          esc(r.id) + '">Buka</button> <b>' + esc(r.judul) + '</b> <span class="muted">' +
          esc(String(r.waktu || "").slice(0, 16).replace("T", " ")) + " · " +
          esc(r.bahasa || "-") + "</span><br><span class=\"muted\">" +
          esc(r.teks.slice(0, 120)) + "</span></p>";
      }).join("") : '<p class="small muted">Belum ada riwayat yang cocok.</p>';
      Array.prototype.forEach.call(el.querySelectorAll(".pm2-buka"), function (tombol) {
        tombol.addEventListener("click", function () {
          var r = riwayat.filter(function (x) { return x.id === tombol.dataset.id; })[0];
          if (r) { $("pm2-hasil").value = r.teks; tampilEkstrak(r.teks); status("Riwayat dibuka: " + r.judul); }
        });
      });
    }
    $("pm2-cari").addEventListener("input", tampilRiwayat);
    $("pm2-simpan").addEventListener("click", function () {
      var teks = $("pm2-hasil").value.trim();
      if (!teks) { status("Belum ada teks untuk disimpan.", true); return; }
      var item = { id: "pm-" + Date.now(), judul: judulDariTeks(teks), teks: teks,
        bahasa: bahasaDipilih().join("+"), ekstrak: ekstrakUmum(teks),
        waktu: new Date().toISOString() };
      riwayat = riwayat.concat([item]).slice(-100);
      tampilRiwayat();
      ctx.store("pemindai").set("riwayat", riwayat).then(function () {
        return ctx.sinkron("pemindai").kirim("pindai-" + item.id, item)
          .then(function () { status("Riwayat tersimpan lokal + tersinkron."); })
          .catch(function (e) { status("Tersimpan lokal. Sinkron gagal: " + e.message, true); });
      }).catch(function (e) { status("Gagal simpan lokal: " + e.message, true); });
    });
    $("pm2-arsip").addEventListener("click", function () {
      var teks = $("pm2-hasil").value.trim();
      if (!teks) { status("Belum ada teks.", true); return; }
      ctx.simpanArsip("Pindai: " + judulDariTeks(teks), teks.slice(0, 2000))
        .then(function () { status("Tersimpan ke Arsip."); })
        .catch(function (e) { status("Gagal simpan Arsip: " + e.message, true); });
    });
    $("pm2-kantor").addEventListener("click", function () {
      status("Mengirim kerja ke komputer kantor…");
      ctx.kirimKerja("lainnya", "Pemindai: OCR penuh / scanner fisik",
        JSON.stringify({ jenis: "pemindai-kantor",
          bahasa: bahasaDipilih(),
          teks_sebagian: $("pm2-hasil").value.slice(0, 2000),
          catatan: "OCR batch/multi-halaman, mode struk/formulir/MRZ/plat, redaksi, " +
            "dan scanner fisik SANE/ADF/eSCL berjalan di komputer kantor, bukan " +
            "browser. Berkas gambar dilampirkan di komputer kantor." }))
        .then(function () {
          status("Kerja terkirim ke komputer kantor. Hasil muncul setelah diproses di sana.");
        })
        .catch(function (e) { status("Gagal kirim kerja: " + e.message, true); });
    });
    ctx.store("pemindai").get("riwayat").then(function (daftar) {
      riwayat = daftar || []; tampilRiwayat();
    }).catch(function () { tampilRiwayat(); });
    return function cleanup() { hentikanKamera(); };
  }

  window.ApexMesin2 = window.ApexMesin2 || {};
  window.ApexMesin2.pemindai = {
    nama: "Pemindai", ikon: "🔎", persen: 45, mount: mount,
    _uji: { BAHASA: BAHASA, uang: uang, ekstrakUmum: ekstrakUmum,
      ekstrakStruk: ekstrakStruk, ekstrakIdentitas: ekstrakIdentitas,
      klasifikasiIsi: klasifikasiIsi, deteksiBahasa: deteksiBahasa,
      otsuAmbang: otsuAmbang, cariRiwayat: cariRiwayat }
  };
})();
