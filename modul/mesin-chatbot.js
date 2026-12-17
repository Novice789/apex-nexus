"use strict";
/* Mesin Chatbot di browser (Fase 2 APEX NEXUS).
   Basis pengetahuan NYATA diekstrak dari ~/workspace/mesin-chatbot
   (pengetahuan-bawaan/*.md, 4 dokumen) + kata buang/sinonim/jangan-
   kupas dari chatbotmesin/pengetahuan.py. Pencarian BM25, stemming
   ringan Bahasa Indonesia, potong dokumen, ringkas ekstraktif, dan
   sintesis jawaban bersitasi diport dari pengetahuan.py + otak.py.
   Dokumen tambahan pengguna disimpan lokal (ctx.store) + sinkron.
   Model AI besar tidak jalan di browser: dikirim via
   ctx.kirimKerja('model-besar') ke komputer kantor. */
(function () {
  var DATA = {"KATA_BUANG":["a","ada","adalah","agar","akan","aku","an","and","anda","antara","apa","apakah","are","atau","bagaimana","belum","berikut","bisa","bisakah","dalam","dan","dari","dengan","di","dia","dimana","dll","for","hanya","how","ia","in","ini","is","itu","jadi","jika","juga","kah","kalau","kami","kamu","kapan","karena","ke","kenapa","ketika","kita","ku","lah","lebih","maka","mengapa","mereka","mohon","mu","nya","of","oleh","on","or","pada","pun","saat","saja","sangat","saya","sebagai","sebelum","setelah","siapa","sudah","supaya","tentang","tersebut","tetapi","the","tidak","to","tolong","untuk","what","when","where","why","with","ya","yaitu","yakni","yang"],"SINONIM":{"hp":"telepon","handphone":"telepon","ponsel":"telepon","telpon":"telepon","smartphone":"telepon","bikin":"buat","membikin":"buat","biaya":"harga","tarif":"harga","ongkos":"harga","berkas":"dokumen","file":"dokumen","arsip":"dokumen","foto":"gambar","potret":"gambar","cepat":"kilat","segera":"kilat","beli":"beli","jual":"jual","cara":"cara","metode":"cara","pakai":"guna","memakai":"guna","perlu":"butuh","memerlukan":"butuh","simpan":"simpan","menyimpan":"simpan","hapus":"hapus","menghapus":"hapus","tanya":"tanya","bertanya":"tanya","jawab":"jawab","menjawab":"jawab","kirim":"kirim","mengirim":"kirim","ambil":"ambil","mengambil":"ambil","buka":"buka","membuka":"buka","tutup":"tutup","menutup":"tutup","tulis":"tulis","menulis":"tulis","baca":"baca","membaca":"baca","atur":"atur","setting":"atur","setelan":"atur","komputer":"komputer","pc":"komputer","laptop":"komputer","uang":"uang","duit":"uang","gratis":"gratis","cuma":"gratis","besar":"besar","gede":"besar","kecil":"kecil","mungil":"kecil","bagus":"bagus","baik":"bagus","rusak":"rusak","error":"rusak","galat":"rusak","sandi":"sandi","password":"sandi","katasandi":"sandi"},"JANGAN_KUPAS":["akan","berani","beras","berisik","berita","bukan","bulan","dengan","dia","diam","dinding","ikan","jalan","jangan","kedua","kemarin","kenapa","kepada","ketiga","makan","memang","menang","menurut","mereka","mesin","pergi","perlu","pernah","pertama","sekali","sekarang","sendiri","taman","tangan","tempat","tentu","terang","terima","terus","tetap","tetapi"],"DOKUMEN":[{"nama":"01-rencana-cadangan.md","isi":"# Rencana Cadangan Empat Mesin Mandiri\n\n## Apa itu rencana cadangan\nRencana cadangan adalah membangun empat mesin yang bisa dioperasikan\nsendiri bila para agen hilang: (1) mesin Injection untuk audit\nkeamanan aplikasi dan web, (2) mesin chatbot, (3) mesin app builder\nuntuk membuat aplikasi, dan (4) mesin design untuk membuat poster,\nlogo, dan design lain. Semuanya ditargetkan mentok 100% dalam arti\nmandiri: berjalan tanpa agen di komputer sendiri, ada installer\npasang-ulang, panduan Bahasa Indonesia sederhana, panel kontrol dari\nHP, cadangan yang bisa dipulihkan, dan teruji pada contoh sendiri.\n\n## Arsitektur komputer kantor dan HP\nMesin dipasang di komputer kantor sebagai server pelengkap yang\nmenyala terus. HP pengguna menjadi panel kontrol lewat VPN pribadi\natau jaringan lokal; port mesin tidak dibuka ke internet umum.\nKomputer kantor idealnya RAM 32-64 GB dan SSD 1 TB. Chatbot dan\ndesign AI lokal yang nyaman butuh GPU NVIDIA dengan VRAM 12-16 GB\natau lebih; tanpa GPU chatbot memakai model kecil dan lebih lambat.\n\n## Riset mingguan\nSetiap minggu dilakukan riset ulang terhadap mesin yang sudah ada\nuntuk mengetahui apa yang kurang dan pembaruan bahasa program atau\nalat baru, supaya selalu selangkah di depan. Laporan mingguan berisi\npersentase tiap mesin dan daftar kekurangan terurut.\n\n## Status mesin\nMesin Injection sekitar 85 persen: modul statis, backdoor, web, dan\nhasil akhir kuat; runtime, trafik, dan pertahanan dinamis menunggu\nHP uji khusus yang di-root. Mesin app builder dan mesin design\nmasing-masing sekitar 88 persen: selesai dan teruji, sisa pembuktian\ndi komputer kantor dan HP pengguna. Mesin chatbot menjawab dari\nbasis pengetahuan lokal dan dari model lokal bila terpasang.\n"},{"nama":"02-cara-memakai-mesin.md","isi":"# Cara Memakai Tiap Mesin\n\n## Mesin app builder\nMesin app builder membuat aplikasi PWA offline dari enam template:\nPWA dasar, catatan, tugas, toko katalog, dashboard, dan chat lokal.\nBuka panelnya dari HP, pilih template, isi nama dan warna, lalu unduh\nhasil ZIP atau satu berkas HTML. Struktur Android siap Capacitor\ndisediakan untuk jalur APK, yang dikompilasi di komputer kantor\ndengan Android Studio.\n\n## Mesin design\nMesin design adalah editor kanvas di panel HP: tambah teks, kotak,\nlingkaran, dan garis, geser dengan sentuhan, ubah warna dan ukuran\nhuruf, atur lapisan, lalu ekspor PNG, SVG, atau PDF. Sembilan\ntemplate siap pakai: poster, postingan Instagram, story, thumbnail,\nbanner web, logo sederhana, kartu nama, sertifikat, dan sampul\npresentasi, dengan delapan palet warna.\n\n## Mesin chatbot\nMesin chatbot menjawab dari basis pengetahuan dokumen milik pengguna\ndengan kutipan dan sumbernya, menyimpan ingatan yang diperintahkan,\ndan memakai model lokal Ollama atau llama.cpp bila terpasang di\nkomputer kantor. Unggah dokumen markdown, teks, docx, atau pdf\nberlapis teks lewat panel supaya chatbot bisa menjawab dari dokumen\nitu; pdf hasil pindai tidak bisa dibaca. Katakan ringkas diikuti nama\ndokumen untuk ringkasannya, ekspor riwayat percakapan dari panel,\ndan beri umpan balik berguna atau tidak berguna di bawah jawaban.\nPerintah ingatan: katakan ingat bahwa untuk menyimpan, apa yang kamu\ningat untuk melihat, dan lupakan untuk menghapus.\n\n## Mesin Injection\nMesin Injection mengaudit APK dan web: modul statis membedah kode,\nmodul backdoor mendeteksi pola berbahaya, modul web memeriksa\nkeamanan situs, modul runtime dan trafik menguji aplikasi yang hidup\ndi HP uji khusus, dan chatbot hasil akhir menyusun kekurangan serta\nlangkah perbaikannya. Tempel tautan web atau pilih berkas APK, centang\nizin kepemilikan, lalu jalankan.\n"},{"nama":"03-keamanan-injection.md","isi":"# Batas Keamanan Mesin Injection\n\n## Target yang boleh diuji\nMesin Injection hanya boleh dipakai pada aplikasi dan web milik\nsendiri atau yang ada izin tertulis dari pemiliknya, dengan akun uji\nsendiri. HP uji harus HP khusus pengujian, bukan HP utama, dan tidak\nberisi data pribadi seperti foto, chat, atau m-banking.\n\n## Serang kode bukan data orang\nPrinsipnya menyerang file dan kode, bukan data pengguna. Mesin tidak\nmengumpulkan, menampilkan, atau menyimpan data pribadi orang lain,\ntoken, OTP, atau kata sandi. Rahasia yang ditemukan tertanam di APK\ndisamarkan dalam laporan. Runtime dan trafik hanya memakai akun dan\ndata uji sendiri.\n\n## Kata sandi dan token\nKata sandi, OTP, token, dan kunci rahasia tidak pernah ditulis di\nchat, dokumen pengetahuan, atau papan tugas. Kredensial disimpan di\npenyimpanan aman atau berkas lokal berizin ketat, dan tidak masuk\ncadangan yang dibagikan.\n"},{"nama":"04-model-lokal.md","isi":"# Model Lokal untuk Chatbot\n\n## Dua otak chatbot\nChatbot mempunyai dua otak. Otak pengetahuan selalu jalan tanpa\nmodel dan tanpa internet: mencari dokumen pengguna dengan BM25 lalu\nmengutip jawabannya beserta sumber. Otak model lokal memakai model\nbahasa yang bobotnya tersimpan di komputer kantor, misalnya lewat\nOllama atau llama.cpp, sehingga jawaban lebih luwes dan tetap\ndiperkaya konteks dokumen pengguna.\n\n## Memilih ukuran model\nKomputer tanpa GPU dan RAM 16 GB cocok memakai model kecil sekitar\n3 miliar parameter. RAM 32 GB bisa memakai model sekitar 7-8 miliar\nparameter dengan kecepatan sedang. GPU dengan VRAM 12-16 GB membuat\nmodel 7-14 miliar parameter nyaman dipakai. Model yang lebih besar\nmenjawab lebih baik tetapi unduhannya lebih besar dan lebih lambat.\n\n## Bila model tidak ada\nBila model lokal belum terpasang atau servernya mati, chatbot jatuh\nkembali ke otak pengetahuan dan memberi tahu pengguna mode yang\ndipakai. Chatbot tidak mengarang jawaban bila dokumennya tidak\nmemuat jawabannya.\n"}]};
  var KATA_BUANG = {};
  DATA.KATA_BUANG.forEach(function (k) { KATA_BUANG[k] = 1; });
  var JANGAN_KUPAS = {};
  DATA.JANGAN_KUPAS.forEach(function (k) { JANGAN_KUPAS[k] = 1; });
  var SINONIM = DATA.SINONIM;
  var AWALAN = [
    ["meng", ["", "k", "g"]], ["meny", ["s", "ny", ""]],
    ["mem", ["", "p", "b", "m"]], ["men", ["", "t", "d"]],
    ["peng", ["", "k", "g"]], ["peny", ["s", "ny", ""]],
    ["pem", ["", "p", "b", "m"]], ["pen", ["", "t", "d"]],
    ["ber", [""]], ["ter", [""]], ["per", [""]],
    ["me", [""]], ["di", [""]], ["pe", [""]],
    ["be", [""]], ["ke", [""]], ["se", [""]]
  ];
  var AKHIRAN = ["kan", "an", "i"];

  function kupasSekali(kata) {
    var hasil = [];
    if (JANGAN_KUPAS[kata] || kata.length < 5) return hasil;
    for (var i = 0; i < AKHIRAN.length; i++) {
      var akhiran = AKHIRAN[i];
      if (kata.slice(-akhiran.length) === akhiran) {
        var dasar = kata.slice(0, -akhiran.length);
        if (dasar.length >= 4) hasil.push(dasar);
        break;
      }
    }
    for (i = 0; i < AWALAN.length; i++) {
      var awalan = AWALAN[i][0];
      if (kata.indexOf(awalan) === 0 && kata.length > awalan.length + 2) {
        var sisa = kata.slice(awalan.length);
        AWALAN[i][1].forEach(function (huruf) {
          var calon = huruf + sisa;
          if (calon.length >= 4 || calon === "isi") hasil.push(calon);
        });
        break;
      }
    }
    return hasil;
  }
  function kandidatDasar(kata) {
    kata = String(kata).toLowerCase();
    var partikel = ["nya", "lah", "kah", "pun", "ku", "mu"];
    for (var i = 0; i < partikel.length; i++) {
      var ak = partikel[i];
      if (kata.slice(-ak.length) === ak && kata.length > ak.length + 3) {
        kata = kata.slice(0, -ak.length); break;
      }
    }
    var semua = {}; semua[kata] = 1;
    var antre = [kata];
    for (var lapis = 0; lapis < 3; lapis++) {
      var baru = [];
      antre.forEach(function (k) {
        kupasSekali(k).forEach(function (calon) {
          if (!semua[calon] && !KATA_BUANG[calon]) { semua[calon] = 1; baru.push(calon); }
        });
      });
      antre = baru;
      if (!antre.length) break;
    }
    Object.keys(semua).forEach(function (k) { if (SINONIM[k]) semua[SINONIM[k]] = 1; });
    return Object.keys(semua).filter(function (k) { return k.length >= 2 && !KATA_BUANG[k]; });
  }
  function grupKata(teks) {
    var grup = [], kataList = String(teks).toLowerCase().match(/[a-z0-9]+/g) || [];
    kataList.forEach(function (kata) {
      if (KATA_BUANG[kata] || kata.length < 2) return;
      var kandidat = kandidatDasar(kata);
      if (kandidat.length) grup.push(kandidat);
    });
    return grup;
  }
  function tokenisasi(teks) {
    var hasil = [];
    grupKata(teks).forEach(function (kandidat) {
      kandidat.slice().sort().forEach(function (k) { hasil.push(k); });
    });
    return hasil;
  }
  function judulDariNama(nama) {
    return String(nama).replace(/\.[^.]+$/, "").replace(/-/g, " ")
      .replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }
  function potongDokumen(teks, namaDokumen) {
    var bagian = [], judul = judulDariNama(namaDokumen), terkumpul = [];
    function simpan() {
      var isi = terkumpul.join("\n").trim();
      if (!isi) return;
      if (isi.length <= 1200) { bagian.push({ dokumen: namaDokumen, bagian: judul, isi: isi }); return; }
      var potong = "";
      isi.split(/\n\s*\n/).forEach(function (paragraf) {
        paragraf = paragraf.trim();
        if (!paragraf) return;
        if (potong.length + paragraf.length > 1200 && potong) {
          bagian.push({ dokumen: namaDokumen, bagian: judul, isi: potong.trim() });
          potong = "";
        }
        potong += paragraf + "\n\n";
      });
      if (potong.trim()) bagian.push({ dokumen: namaDokumen, bagian: judul, isi: potong.trim() });
    }
    String(teks).split("\n").forEach(function (baris) {
      var cocok = baris.match(/^#{1,4}\s+(.*\S)\s*$/);
      if (cocok) { simpan(); terkumpul = []; judul = cocok[1].trim(); }
      else terkumpul.push(baris);
    });
    simpan();
    bagian.forEach(function (b, i) { b.indeks = i; });
    return bagian;
  }
  function semuaPotongan(dokumenList) {
    var hasil = [];
    dokumenList.forEach(function (d) { hasil = hasil.concat(potongDokumen(d.isi, d.nama)); });
    return hasil;
  }
  /* BM25 persis pengetahuan.cari: k1=1.5 b=0.75, bonus frasa, ambang 0.35 */
  function cari(pertanyaan, dokumenList, jumlah) {
    jumlah = jumlah || 3;
    var grup = grupKata(pertanyaan);
    if (!grup.length) return [];
    var potongan = semuaPotongan(dokumenList);
    if (!potongan.length) return [];
    var tokenPotongan = potongan.map(function (p) { return tokenisasi(p.bagian + " " + p.isi); });
    var n = potongan.length;
    var rata = tokenPotongan.reduce(function (a, t) { return a + t.length; }, 0) / Math.max(n, 1) || 1;
    var df = {};
    tokenPotongan.forEach(function (token) {
      var unik = {};
      token.forEach(function (k) { unik[k] = 1; });
      Object.keys(unik).forEach(function (k) { df[k] = (df[k] || 0) + 1; });
    });
    var k1 = 1.5, b = 0.75, hasil = [];
    var frasa = String(pertanyaan).toLowerCase().split(/\s+/).join(" ");
    potongan.forEach(function (p, idx) {
      var token = tokenPotongan[idx];
      if (!token.length) return;
      var tf = {};
      token.forEach(function (k) { tf[k] = (tf[k] || 0) + 1; });
      var skor = 0, cocok = 0;
      grup.forEach(function (kandidat) {
        var terbaik = 0;
        kandidat.forEach(function (kata) {
          if (!tf[kata]) return;
          var idf = Math.log(1 + (n - df[kata] + 0.5) / (df[kata] + 0.5));
          var penyebut = tf[kata] + k1 * (1 - b + b * token.length / rata);
          terbaik = Math.max(terbaik, idf * (tf[kata] * (k1 + 1)) / penyebut);
        });
        if (terbaik > 0) { cocok += 1; skor += terbaik; }
      });
      if (!cocok) return;
      if (frasa.length > 8 && (p.bagian + " " + p.isi).toLowerCase().indexOf(frasa) >= 0) skor *= 1.5;
      skor *= 0.5 + 0.5 * (cocok / grup.length);
      hasil.push({ dokumen: p.dokumen, bagian: p.bagian, isi: p.isi,
        indeks: p.indeks, skor: Math.round(skor * 1000) / 1000, kata_cocok: cocok });
    });
    hasil.sort(function (x, y) { return y.skor - x.skor; });
    return hasil.filter(function (h) { return h.skor >= 0.35; }).slice(0, jumlah);
  }
  function kalimatDokumen(potongan) {
    var kalimat = [];
    potongan.forEach(function (p) {
      var isi = p.isi.replace(/^#+\s+.*$/gm, "").replace(/[*_`>]/g, "");
      isi = isi.split(/\s+/).join(" ");
      isi.replace(/([.!?])\s+/g, "$1\n").split("\n").forEach(function (s) {
        s = s.trim();
        var huruf = (s.match(/[A-Za-zÀ-ÿ]/g) || []).length;
        if (s.length >= 30 && huruf >= 20)
          kalimat.push({ teks: s, bagian: p.bagian, dokumen: p.dokumen });
      });
    });
    return kalimat;
  }
  function slugify(teks) {
    return String(teks).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  function temukanDokumen(nama, dokumenList) {
    var cariNama = String(nama || "").trim().toLowerCase()
      .replace(/\.(md|txt|docx|pdf|html|htm|json|csv|tsv)$/, "");
    var daftar = dokumenList.map(function (d) {
      return { nama: d.nama, slug: slugify(d.nama.replace(/\.[^.]+$/, "")), isi: d.isi };
    });
    if (!cariNama) throw new Error('Sebutkan nama dokumennya, mis. "ringkas rencana cadangan". Dokumen yang ada: ' +
      (daftar.map(function (d) { return d.slug; }).join(", ") || "(kosong)"));
    var slugCari = slugify(cariNama);
    for (var i = 0; i < daftar.length; i++)
      if (daftar[i].slug === slugCari || daftar[i].nama.toLowerCase() === cariNama) return daftar[i];
    var cocok = daftar.filter(function (d) {
      return d.slug.indexOf(slugCari) >= 0 || slugCari.indexOf(d.slug) >= 0;
    });
    if (cocok.length === 1) return cocok[0];
    if (cocok.length > 1) throw new Error('Nama dokumen ambigu, cocok dengan: ' +
      cocok.map(function (d) { return d.slug; }).join(", ") + ". Sebutkan lebih persis.");
    throw new Error('Dokumen "' + nama + '" tidak ditemukan. Dokumen yang ada: ' +
      daftar.map(function (d) { return d.slug; }).join(", "));
  }
  function ringkasDokumen(nama, dokumenList, tingkat) {
    var dokumen = temukanDokumen(nama, dokumenList);
    var potongan = semuaPotongan(dokumenList).filter(function (p) { return p.dokumen === dokumen.nama; });
    var kalimat = kalimatDokumen(potongan);
    if (!kalimat.length) throw new Error("Dokumen " + dokumen.nama +
      " tidak punya kalimat yang cukup panjang untuk diringkas.");
    var jumlah;
    if (tingkat === "singkat" || tingkat === "pendek") jumlah = Math.min(2, kalimat.length);
    else if (["panjang", "lengkap", "mendalam"].indexOf(tingkat) >= 0)
      jumlah = Math.min(10, Math.max(3, Math.floor((kalimat.length + 1) / 2)));
    else jumlah = Math.min(5, Math.max(1, Math.floor((kalimat.length + 2) / 3)));
    var frekuensi = {}, tokenKalimat = [];
    kalimat.forEach(function (k) {
      var token = {};
      grupKata(k.teks).forEach(function (kandidat) {
        kandidat.forEach(function (x) { token[x] = 1; });
      });
      tokenKalimat.push(token);
      Object.keys(token).forEach(function (x) { frekuensi[x] = (frekuensi[x] || 0) + 1; });
    });
    var skor = kalimat.map(function (k, i) {
      var token = Object.keys(tokenKalimat[i]);
      if (!token.length) return 0;
      var nilai = token.reduce(function (a, x) { return a + Math.log(1 + frekuensi[x]); }, 0) /
        Math.sqrt(token.length);
      nilai *= 1 + 0.5 / (1 + i);
      if (k.teks.length > 280) nilai *= 0.7;
      return nilai;
    });
    var urutan = kalimat.map(function (_, i) { return i; })
      .sort(function (x, y) { return skor[y] - skor[x]; });
    var terpilih = [];
    for (var u = 0; u < urutan.length && terpilih.length < jumlah; u++) {
      var i2 = urutan[u], mirip = false;
      for (var j = 0; j < terpilih.length; j++) {
        var a = tokenKalimat[i2], bset = tokenKalimat[terpilih[j]];
        var irisan = Object.keys(a).filter(function (x) { return bset[x]; }).length;
        if (irisan >= 0.8 * Math.max(1, Math.min(Object.keys(a).length, Object.keys(bset).length))) {
          mirip = true; break;
        }
      }
      if (!mirip) terpilih.push(i2);
    }
    terpilih.sort(function (x, y) { return x - y; });
    var pilihan = terpilih.map(function (i) { return kalimat[i]; });
    return { dokumen: dokumen.nama, slug: dokumen.slug,
      ringkasan: pilihan.map(function (k) { return k.teks; }).join(" "),
      kalimat: pilihan, jumlah_kalimat_dokumen: kalimat.length, mode: "ekstraktif" };
  }
  /* Sintesis ekstraktif bersitasi persis otak._jawaban_pengetahuan */
  function jawabanPengetahuan(pesan, hasilCari) {
    if (!hasilCari.length) return {
      jawaban: "Maaf, saya tidak menemukan itu di basis pengetahuan saya, jadi saya " +
        "tidak mau mengarang. Coba tanya dengan kata lain, atau tambah dokumennya " +
        "di bawah supaya saya bisa menjawab dari sana.",
      mode: "tidak-tahu", sumber: [] };
    var grup = grupKata(pesan), calon = [];
    hasilCari.slice(0, 3).forEach(function (h) {
      kalimatDokumen([h]).forEach(function (k) {
        var token = {};
        grupKata(k.teks).forEach(function (kandidat) {
          kandidat.forEach(function (x) { token[x] = 1; });
        });
        var cocokGrup = grup.filter(function (g) {
          return g.some(function (x) { return token[x]; });
        }).length;
        if (cocokGrup) calon.push({ cocok: cocokGrup, k: k });
      });
    });
    calon.sort(function (x, y) { return y.cocok - x.cocok; });
    var terpilih = [], terlihat = {};
    calon.forEach(function (c) {
      if (terlihat[c.k.teks] || terpilih.length >= 3) return;
      terlihat[c.k.teks] = 1; terpilih.push(c.k);
    });
    var sumberSemua = hasilCari.map(function (h) {
      return { dokumen: h.dokumen, bagian: h.bagian, skor: h.skor };
    });
    if (terpilih.length >= 2) {
      var dokUnik = {};
      terpilih.forEach(function (k) { dokUnik[k.dokumen] = 1; });
      return { jawaban: "Dari dokumen saya:\n\n" + terpilih.map(function (k) {
          return "- " + k.teks + " [" + k.dokumen + " — " + k.bagian + "]";
        }).join("\n") + "\n\nSumber: " + Object.keys(dokUnik).sort().join(", "),
        mode: "pengetahuan", sumber: sumberSemua };
    }
    var teratas = hasilCari[0];
    var kalimat = kalimatDokumen([teratas]).slice(0, 4), kutipan;
    if (kalimat.length) kutipan = kalimat.map(function (k) {
      return "- " + k.teks + " [" + k.dokumen + " — " + k.bagian + "]";
    }).join("\n");
    else {
      var isi = teratas.isi.trim();
      if (isi.length > 700) isi = isi.slice(0, 700).replace(/\s+\S*$/, "") + "…";
      kutipan = isi + " [" + teratas.dokumen + " — " + teratas.bagian + "]";
    }
    var jawaban = "Menurut dokumen saya (" + teratas.bagian + "):\n\n" + kutipan +
      "\n\nSumber: " + teratas.dokumen;
    if (hasilCari.length > 1)
      jawaban += "\nBerkaitan juga: " + hasilCari.slice(1).map(function (h) {
        return h.dokumen + " (" + h.bagian + ")";
      }).join(", ");
    return { jawaban: jawaban, mode: "pengetahuan", sumber: sumberSemua };
  }

  var BANTUAN = "Saya bisa membantu dengan cara ini:\n" +
    "- Tanya tentang dokumen pengetahuan, misalnya \"apa itu rencana cadangan?\" — saya jawab dengan kutipan dan sumbernya.\n" +
    "- \"ingat bahwa ...\" menyimpan ingatan, \"apa yang kamu ingat\" melihatnya, \"lupakan ...\" menghapusnya.\n" +
    "- \"ringkas <nama dokumen>\" untuk ringkasan ekstraktif bersitasi.\n" +
    "- \"status mesin\" untuk jumlah dokumen dan ingatan.\n" +
    "- Tambah pengetahuan sendiri lewat formulir di bawah (tersimpan lokal + sinkron).\n" +
    "- Pertanyaan bebas di luar dokumen: tombol \"Tanya model besar\" mengirimnya ke komputer kantor; di browser saya tidak mengarang.";
  /* Otak aturan + pengetahuan. state: {dokumen:[{nama,isi}], ingatan:[{isi,jenis}]}.
     Mengembalikan {jawaban, mode, sumber, ubah?} — ubah menandai ingatan berubah. */
  function jawab(pesan, state) {
    var teks = String(pesan || "").split(/\s+/).join(" ").trim();
    var rendah = teks.toLowerCase().replace(/^[ .!?]+|[ .!?]+$/g, "");
    function balas(jawaban, mode, ubah) {
      return { jawaban: jawaban, mode: mode || "aturan", sumber: [], ubah: !!ubah };
    }
    if (!teks) return balas("Tulis pertanyaannya dulu, atau ketik \"bantuan\".");
    var cocok = teks.match(/^(?:tolong\s+)?(?:ringkas(?:kan)?|buat(?:kan)?\s+ringkasan|ringkasan)(?:\s+(singkat|pendek|sedang|panjang|lengkap|mendalam))?(?:\s+dokumen)?\s+(.+)$/i);
    if (cocok) {
      try {
        var hasil = ringkasDokumen(cocok[2].replace(/[ .!?]+$/, ""), state.dokumen, cocok[1]);
        return { jawaban: "Ringkasan " + hasil.dokumen + " (mode: ekstraktif, " +
            hasil.kalimat.length + " dari " + hasil.jumlah_kalimat_dokumen +
            " kalimat terpenting):\n\n" + hasil.kalimat.map(function (k) {
              return "- " + k.teks + " [" + k.dokumen + " — " + k.bagian + "]";
            }).join("\n") + "\n\nSumber: " + hasil.dokumen,
          mode: "ringkasan",
          sumber: hasil.kalimat.map(function (k) {
            return { dokumen: k.dokumen, bagian: k.bagian, skor: 0 };
          }) };
      } catch (e) { return balas(e.message); }
    }
    cocok = teks.match(/^(?:tolong\s+)?ingat(?:kan)?(?:\s+bahwa)?\s*[:\-]?\s+(.+)$/i);
    if (cocok && rendah.indexOf("ingatan") !== 0) {
      var isi = cocok[1].replace(/[ .]+$/, "");
      var sudah = state.ingatan.some(function (x) {
        return x.isi.toLowerCase() === isi.toLowerCase();
      });
      if (sudah) return balas("Itu sudah ada di ingatan saya: " + isi);
      var jenis = /\bsaya suka\b|\baku suka\b|\bpreferensi\b/i.test(isi) ? "preferensi" : "fakta";
      state.ingatan.push({ isi: isi, jenis: jenis });
      return balas("Siap, sudah saya ingat [" + jenis + "]: " + isi, "aturan", true);
    }
    if (/\bapa yang (kamu|kau) ingat\b|\bingatan(mu| kamu)?\b/.test(rendah) &&
        rendah.indexOf("lupakan") < 0) {
      if (!state.ingatan.length)
        return balas('Ingatan saya masih kosong. Katakan "ingat bahwa ..." untuk mengisi.');
      return balas("Yang saya ingat:\n" + state.ingatan.map(function (x, i) {
        return (i + 1) + ". [" + (x.jenis || "fakta") + "] " + x.isi;
      }).join("\n"));
    }
    cocok = teks.match(/^(?:tolong\s+)?lupakan\s+(.+)$/i);
    if (cocok) {
      var kata = cocok[1].replace(/[ .]+$/, "").toLowerCase();
      var terhapus = state.ingatan.filter(function (x) {
        return x.isi.toLowerCase().indexOf(kata) >= 0;
      });
      state.ingatan = state.ingatan.filter(function (x) {
        return x.isi.toLowerCase().indexOf(kata) < 0;
      });
      if (terhapus.length) return balas("Sudah saya lupakan: " +
        terhapus.map(function (x) { return x.isi; }).join("; "), "aturan", true);
      return balas('Tidak ada ingatan yang mengandung "' + kata + '".');
    }
    if (/^(halo|hai|hei|assalamualaikum|selamat (pagi|siang|sore|malam)|pagi|siang|sore|malam)\b/.test(rendah))
      return balas('Halo! Saya chatbot APEX. Tanya apa saja, atau ketik "bantuan".');
    if (/\bsiapa (kamu|kau|nama(mu)?)\b|\bnama(mu| kamu)\b/.test(rendah))
      return balas("Saya chatbot mesin cadangan APEX NEXUS. Saya menjawab dari dokumen " +
        "pengetahuan dan ingatan yang tersimpan lokal; model AI besar berjalan di " +
        "komputer kantor, bukan di browser ini.");
    if (["bantuan", "help", "menu", "tolong"].indexOf(rendah) >= 0 ||
        /\bbisa apa\b|\bkemampuan(mu)?\b/.test(rendah)) return balas(BANTUAN);
    if (/\bstatus( mesin| otak)?\b|\botak apa\b|\bmode apa\b/.test(rendah))
      return balas("Status chatbot:\n- Otak: pengetahuan BM25 di browser (tanpa model).\n" +
        "- Basis pengetahuan: " + state.dokumen.length + " dokumen (" +
        semuaPotongan(state.dokumen).length + " potongan).\n" +
        "- Ingatan: " + state.ingatan.length + " tersimpan.");
    if (/\bterima kasih\b|\bmakasih\b/.test(rendah))
      return balas("Sama-sama. Ada lagi yang bisa saya bantu?");
    if (/\bjam berapa\b/.test(rendah)) {
      var d = new Date();
      return balas("Sekarang pukul " + ("0" + d.getHours()).slice(-2) + "." +
        ("0" + d.getMinutes()).slice(-2) + " waktu perangkat ini.");
    }
    if (/\btanggal berapa\b|\bhari apa\b/.test(rendah)) {
      var hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"][new Date().getDay()];
      var tgl = new Date();
      return balas("Hari ini " + hari + ", " + ("0" + tgl.getDate()).slice(-2) + "-" +
        ("0" + (tgl.getMonth() + 1)).slice(-2) + "-" + tgl.getFullYear() + ".");
    }
    return jawabanPengetahuan(teks, cari(teks, state.dokumen, 3));
  }

  /* ---------- UI ---------- */
  function mount(el, ctx) {
    var esc = ctx.esc || function (s) { return String(s == null ? "" : s); };
    el.innerHTML =
      '<div class="card"><h3>🤖 Chatbot</h3>' +
      '<p class="muted small">Menjawab dari basis pengetahuan dengan kutipan + sumber; mengaku tidak tahu bila tidak ada. Model besar di komputer kantor.</p>' +
      '<div id="cb2-log" style="max-height:50vh;overflow:auto"></div>' +
      '<textarea id="cb2-tanya" rows="2" placeholder="Tanya… mis. apa itu rencana cadangan?"></textarea>' +
      '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.5rem">' +
      '<button class="btn" id="cb2-kirim">Tanya</button>' +
      '<button class="btn ghost small" id="cb2-model">Tanya model besar (kantor)</button>' +
      '<button class="btn ghost small" id="cb2-bersih">Bersihkan riwayat</button></div>' +
      '<p class="small" data-status id="cb2-status"></p></div>' +
      '<div class="card"><h4>Tambah pengetahuan</h4>' +
      '<label class="small">Nama dokumen</label><input id="cb2-nama-dok" type="text" placeholder="mis. catatan-toko">' +
      '<label class="small">Isi (teks/markdown; # Judul memisah bagian)</label>' +
      '<textarea id="cb2-isi-dok" rows="4"></textarea>' +
      '<label class="small">atau unggah .md/.txt<input id="cb2-berkas" type="file" accept=".md,.txt,text/plain,text/markdown"></label>' +
      '<button class="btn ghost small" id="cb2-tambah">Simpan pengetahuan</button>' +
      '<div id="cb2-daftar-dok"></div></div>';
    function $(id) { return el.querySelector("#" + id); }
    var state = { dokumen: DATA.DOKUMEN.slice(), ingatan: [] };
    var riwayat = [];
    function status(pesan, err) {
      var s = $("cb2-status"); s.textContent = pesan || "";
      s.className = err ? "err small" : "ok small";
    }
    function tampilLog() {
      $("cb2-log").innerHTML = riwayat.map(function (r) {
        var siapa = r.peran === "pengguna" ? "Kamu" : "Chatbot";
        return '<p class="small" style="white-space:pre-wrap"><b>' + siapa + ":</b> " +
          esc(r.isi) + (r.mode ? ' <span class="muted">(' + esc(r.mode) + ")</span>" : "") + "</p>";
      }).join("");
      $("cb2-log").scrollTop = $("cb2-log").scrollHeight;
    }
    function tampilDokumen() {
      $("cb2-daftar-dok").innerHTML = '<p class="small"><b>Dokumen (' + state.dokumen.length +
        ")</b></p>" + state.dokumen.map(function (d) {
          return '<p class="small muted">' + esc(d.nama) + " — " +
            potongDokumen(d.isi, d.nama).length + " potongan</p>";
        }).join("");
    }
    function simpanLokal() {
      var st = ctx.store("chatbot");
      return Promise.all([
        st.set("riwayat", riwayat.slice(-100)),
        st.set("ingatan", state.ingatan),
        st.set("dokumen-tambahan", state.dokumen.slice(DATA.DOKUMEN.length))
      ]);
    }
    function sinkron(nama, data) {
      return ctx.sinkron("chatbot").kirim(nama, data)
        .then(function () { status("Tersimpan lokal + tersinkron."); })
        .catch(function (e) { status("Tersimpan lokal. Sinkron gagal: " + e.message, true); });
    }
    function kirim() {
      var teks = $("cb2-tanya").value.trim();
      if (!teks) return;
      $("cb2-tanya").value = "";
      riwayat.push({ peran: "pengguna", isi: teks, waktu: new Date().toISOString() });
      var hasil = jawab(teks, state);
      riwayat.push({ peran: "bot", isi: hasil.jawaban, mode: hasil.mode,
        sumber: hasil.sumber, waktu: new Date().toISOString() });
      tampilLog();
      simpanLokal().catch(function (e) { status("Gagal simpan lokal: " + e.message, true); });
      if (hasil.ubah) sinkron("ingatan-chatbot", { ingatan: state.ingatan });
      if (hasil.mode === "tidak-tahu")
        status("Tidak ada di dokumen. Tambah pengetahuan, atau tanya model besar.", true);
      else status("");
    }
    $("cb2-kirim").addEventListener("click", kirim);
    $("cb2-tanya").addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); kirim(); }
    });
    $("cb2-model").addEventListener("click", function () {
      var teks = $("cb2-tanya").value.trim() ||
        (riwayat.filter(function (r) { return r.peran === "pengguna"; }).slice(-1)[0] || {}).isi;
      if (!teks) { status("Tulis pertanyaannya dulu.", true); return; }
      var konteks = cari(teks, state.dokumen, 3);
      status("Mengirim ke model besar…");
      ctx.kirimKerja("model-besar", "Chatbot model besar: " + teks.slice(0, 80),
        JSON.stringify({ pertanyaan: teks,
          konteks_dokumen: konteks.map(function (h) {
            return { dokumen: h.dokumen, bagian: h.bagian, isi: h.isi };
          }),
          ingatan: state.ingatan,
          catatan: "Model AI besar berjalan di komputer kantor (Ollama/llama.cpp), " +
            "bukan di browser. Jawab dari konteks bila ada, sebut sumber, jangan mengarang." }))
        .then(function () {
          status("Pertanyaan terkirim ke komputer kantor. Jawaban model muncul di daftar kerja setelah diproses.");
        })
        .catch(function (e) { status("Gagal kirim kerja: " + e.message, true); });
    });
    $("cb2-bersih").addEventListener("click", function () {
      riwayat = []; tampilLog();
      simpanLokal().then(function () { status("Riwayat lokal dibersihkan."); })
        .catch(function (e) { status(e.message, true); });
    });
    function tambahDokumen(nama, isi) {
      nama = String(nama || "").trim();
      isi = String(isi || "").trim();
      if (!nama || !isi) { status("Nama dan isi dokumen wajib diisi.", true); return; }
      if (!/\.(md|txt)$/i.test(nama)) nama += ".md";
      if (isi.length > 2 * 1024 * 1024) { status("Dokumen terlalu besar (maks 2 MB teks).", true); return; }
      var lama = state.dokumen.findIndex(function (d) { return d.nama === nama; });
      if (lama >= 0 && lama < DATA.DOKUMEN.length) {
        status("Nama itu dokumen bawaan; pakai nama lain.", true); return;
      }
      if (lama >= 0) state.dokumen[lama] = { nama: nama, isi: isi };
      else state.dokumen.push({ nama: nama, isi: isi });
      tampilDokumen();
      simpanLokal().then(function () {
        return sinkron("pengetahuan-" + slugify(nama), { nama: nama, isi: isi });
      }).catch(function (e) { status("Gagal simpan: " + e.message, true); });
    }
    $("cb2-tambah").addEventListener("click", function () {
      tambahDokumen($("cb2-nama-dok").value, $("cb2-isi-dok").value);
    });
    $("cb2-berkas").addEventListener("change", function () {
      var berkas = this.files && this.files[0];
      if (!berkas) return;
      berkas.text().then(function (isi) { tambahDokumen(berkas.name, isi); })
        .catch(function (e) { status("Gagal baca berkas: " + e.message, true); });
    });
    var st = ctx.store("chatbot");
    Promise.all([st.get("riwayat"), st.get("ingatan"), st.get("dokumen-tambahan")])
      .then(function (hasil) {
        riwayat = hasil[0] || [];
        state.ingatan = hasil[1] || [];
        state.dokumen = DATA.DOKUMEN.concat(hasil[2] || []);
        tampilLog(); tampilDokumen();
        if (!riwayat.length) status('Siap. Coba: "apa itu rencana cadangan?" atau "bantuan".');
      })
      .catch(function () { tampilDokumen(); });
    tampilDokumen();
    return function cleanup() {};
  }

  window.ApexMesin2 = window.ApexMesin2 || {};
  window.ApexMesin2.chatbot = {
    nama: "Chatbot", ikon: "🤖", persen: 55, mount: mount,
    _uji: { DATA: DATA, kandidatDasar: kandidatDasar, grupKata: grupKata,
      tokenisasi: tokenisasi, potongDokumen: potongDokumen,
      semuaPotongan: semuaPotongan, cari: cari, ringkasDokumen: ringkasDokumen,
      jawabanPengetahuan: jawabanPengetahuan, jawab: jawab, slugify: slugify }
  };
})();
