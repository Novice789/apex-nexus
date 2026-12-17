"use strict";
/* Mesin Backsound di browser (Fase 2 APEX NEXUS).
   102 preset NYATA diekstrak dari ~/workspace/mesin-backsound
   (backsoundmesin/preset.py 1.0.0): musik 28, jingle 14, SFX 34,
   UI 14, ambience 12. Sintesis diport dari Python: osilator harmonik
   + ADSR + filter satu kutub + noise terfilter + drum, dirender ke
   sampel lalu diputar WebAudio (bukan berkas). RNG seed memakai
   mulberry32, jadi urutan acak melodi/noise tidak identik byte-per-
   byte dengan Python random, tetapi parameter & struktur sama.
   Editor WAV/analisis/ekspor MP3-MIDI mesin asli tidak ikut;
   pre-mix ffmpeg dikirim sebagai kerja komputer kantor. */
(function () {
  var DATA = {"SKALA":{"mayor":[0,2,4,5,7,9,11],"minor":[0,2,3,5,7,8,10],"dorian":[0,2,3,5,7,9,10],"pentatonik-mayor":[0,2,4,7,9],"pentatonik-minor":[0,3,5,7,10],"slendro-pendekatan":[0,2,5,7,9],"pelog-pendekatan":[0,1,3,7,8],"hijaz":[0,1,4,5,7,8,10],"blues":[0,3,5,6,7,10]},"KUALITAS":{"maj":[0,4,7],"min":[0,3,7],"maj7":[0,4,7,11],"min7":[0,3,7,10],"dom7":[0,4,7,10],"sus4":[0,5,7],"add9":[0,4,7,14],"min9":[0,3,7,14],"dim":[0,3,6],"aug":[0,4,8],"power":[0,7,12]},"TIMBRE":{"piano":{"harm":[[1,1],[2,0.5],[3,0.25],[4,0.12]],"adsr":[0.004,0.35,0.25,0.25],"cerah":0.85},"pad":{"harm":[[1,1],[2,0.35],[3,0.12]],"adsr":[0.35,0.4,0.8,0.5],"cerah":0.45},"strings":{"harm":[[1,1],[2,0.55],[3,0.3],[4,0.18],[5,0.1]],"adsr":[0.18,0.3,0.85,0.35],"cerah":0.6},"pluck":{"harm":[[1,1],[2,0.6],[3,0.3]],"adsr":[0.003,0.18,0.05,0.12],"cerah":0.8},"gitar":{"harm":[[1,1],[2,0.45],[3,0.2],[5,0.06]],"adsr":[0.005,0.3,0.18,0.2],"cerah":0.75},"bell":{"harm":[[1,1],[2.76,0.5],[5.4,0.22],[8.9,0.08]],"adsr":[0.002,0.6,0.08,0.5],"cerah":0.95},"sine":{"harm":[[1,1]],"adsr":[0.01,0.1,0.9,0.1],"cerah":1.0},"flute":{"harm":[[1,1],[2,0.18],[3,0.05]],"adsr":[0.06,0.12,0.9,0.12],"cerah":0.8},"synth":{"harm":[[1,1],[2,0.4],[3,0.28],[4,0.16],[5,0.1],[6,0.06]],"adsr":[0.01,0.15,0.7,0.15],"cerah":0.65},"bass":{"harm":[[1,1],[2,0.35],[3,0.1]],"adsr":[0.006,0.15,0.75,0.1],"cerah":0.5},"bass-synth":{"harm":[[1,1],[2,0.5],[3,0.3],[4,0.15]],"adsr":[0.004,0.12,0.6,0.08],"cerah":0.55},"brass":{"harm":[[1,1],[2,0.6],[3,0.4],[4,0.25],[5,0.14]],"adsr":[0.05,0.2,0.85,0.18],"cerah":0.7},"organ":{"harm":[[1,1],[2,0.5],[3,0.33],[4,0.25]],"adsr":[0.02,0.08,0.95,0.08],"cerah":0.8},"gamelan":{"harm":[[1,1],[2.02,0.55],[3.9,0.3],[5.1,0.12]],"adsr":[0.002,0.9,0.05,0.8],"cerah":0.9},"marimba":{"harm":[[1,1],[3.9,0.35],[9.2,0.08]],"adsr":[0.003,0.25,0.04,0.15],"cerah":0.9},"kotak-musik":{"harm":[[1,1],[4,0.3],[8,0.1]],"adsr":[0.002,0.5,0.05,0.4],"cerah":0.95},"koor":{"harm":[[1,1],[2,0.3],[3,0.15]],"adsr":[0.4,0.4,0.85,0.5],"cerah":0.4}},"POLA_DRUM":{"tanpa":["................","................","................"],"lembut":["x.......x.......","....x.......x...","x.x.x.x.x.x.x.x."],"pop":["x......x..x.....","....x.......x...","x.x.x.x.x.x.x.x."],"lantai4":["x...x...x...x...","....x.......x...","..x...x...x...x."],"lofi":["x.....x.........","....x.......x...","x..x..x.x..x..x."],"jazz":["x.......x.......","......x.......x.","x..x.x..x..x.x.."],"gamelan":["x...............","........x.......","x.x.x.x.x.x.x.x."],"trailer":["X.......X.......","................","................"],"anak":["x...x...x...x...","....x.......x...","x...x...x...x..."],"orkestra":["X...............","........X.......","................"],"elektronik":["x...x...x...x...","....x.......x...","x.xxx.x.x.xxx.x."],"akustik":["x......x........","....x.......x...","..x...x...x...x."],"funk":["x..x..x...x.....","....x..x....x...","xxxxxxxxxxxxxxxx"],"reggae":["......x.........","....x.......x...","..x...x...x...x."],"waltz":["x...............","....x...x.......","x...x...x......."],"mars":["x...x...x...x...","x.x.x.x.x.x.x.x.","x.x.x.x.x.x.x.x."]},"MUSIK":[{"slug":"tenang-piano","nama":"Tenang Piano","keterangan":"Piano lembut + pad, untuk relaksasi/tutorial.","tempo":72,"kunci":60,"skala":"mayor","progresi":[[0,"maj7"],[9,"min7"],[5,"maj7"],[7,"dom7"]],"drum":"tanpa","melodi":"piano","pad":"pad","bass":"bass","energi":0.3,"densitas":0.45,"arpeggio":0,"swing":0.0,"bass_pola":"dasar"},{"slug":"semangat-pop","nama":"Semangat Pop","keterangan":"Pop cerah 4 akor, drum pop.","tempo":118,"kunci":60,"skala":"mayor","progresi":[[0,"maj"],[7,"maj"],[9,"min"],[5,"maj"]],"drum":"pop","melodi":"pluck","pad":"pad","bass":"bass","energi":0.75,"densitas":0.65,"arpeggio":1,"swing":0.0,"bass_pola":"dasar"},{"slug":"tegang-minor","nama":"Tegang Minor","keterangan":"Minor gelap, denyut rendah.","tempo":92,"kunci":57,"skala":"minor","progresi":[[0,"min"],[0,"min"],[8,"maj"],[10,"maj"]],"drum":"lembut","melodi":"strings","pad":"strings","bass":"bass","energi":0.55,"densitas":0.4,"arpeggio":0,"swing":0.0,"bass_pola":"denyut"},{"slug":"sedih-piano","nama":"Sedih Piano","keterangan":"Piano minor lambat menyayat.","tempo":64,"kunci":57,"skala":"minor","progresi":[[0,"min9"],[5,"min7"],[8,"maj7"],[7,"dom7"]],"drum":"tanpa","melodi":"piano","pad":"pad","bass":"bass","energi":0.25,"densitas":0.4,"arpeggio":0,"swing":0.0,"bass_pola":"dasar"},{"slug":"ceria-anak","nama":"Ceria Anak","keterangan":"Marimba ceria pentatonik.","tempo":112,"kunci":65,"skala":"pentatonik-mayor","progresi":[[0,"maj"],[5,"maj"],[7,"maj"],[0,"maj"]],"drum":"anak","melodi":"marimba","pad":"organ","bass":"bass","energi":0.7,"densitas":0.6,"arpeggio":0,"swing":0.0,"bass_pola":"dasar"},{"slug":"sinematik-epik","nama":"Sinematik Epik","keterangan":"Strings+brass+taiko trailer film.","tempo":84,"kunci":62,"skala":"minor","progresi":[[0,"min"],[8,"maj"],[3,"maj"],[10,"maj"]],"drum":"trailer","melodi":"brass","pad":"strings","bass":"bass","energi":0.85,"densitas":0.45,"arpeggio":0,"swing":0.0,"bass_pola":"denyut"},{"slug":"lofi-santai","nama":"Lo-fi Santai","keterangan":"Akor jazzy, swing, drum lofi.","tempo":78,"kunci":63,"skala":"dorian","progresi":[[0,"min7"],[5,"dom7"],[10,"maj7"],[3,"maj7"]],"drum":"lofi","melodi":"piano","pad":"pad","bass":"bass","energi":0.4,"densitas":0.45,"arpeggio":0,"swing":0.18,"bass_pola":"dasar"},{"slug":"elektronik-dansa","nama":"Elektronik Dansa","keterangan":"Synth + four-on-the-floor.","tempo":126,"kunci":57,"skala":"minor","progresi":[[0,"min"],[10,"maj"],[8,"maj"],[10,"maj"]],"drum":"lantai4","melodi":"synth","pad":"synth","bass":"bass-synth","energi":0.9,"densitas":0.55,"arpeggio":2,"swing":0.0,"bass_pola":"denyut"},{"slug":"akustik-gitar","nama":"Akustik Gitar","keterangan":"Petikan gitar + drum akustik ringan.","tempo":96,"kunci":62,"skala":"mayor","progresi":[[0,"maj"],[9,"min"],[5,"maj"],[7,"maj"]],"drum":"akustik","melodi":"gitar","pad":"gitar","bass":"bass","energi":0.5,"densitas":0.55,"arpeggio":1,"swing":0.0,"bass_pola":"dasar"},{"slug":"orkestra-megah","nama":"Orkestra Megah","keterangan":"Strings, brass, timpani.","tempo":76,"kunci":60,"skala":"mayor","progresi":[[0,"maj"],[5,"maj"],[9,"min"],[7,"dom7"]],"drum":"orkestra","melodi":"strings","pad":"strings","bass":"bass","energi":0.7,"densitas":0.5,"arpeggio":0,"swing":0.0,"bass_pola":"dasar"},{"slug":"gamelan-slendro","nama":"Gamelan Slendro (pendekatan)","keterangan":"Metalofon pendekatan slendro + gong.","tempo":88,"kunci":62,"skala":"slendro-pendekatan","progresi":[[0,"power"],[7,"power"],[5,"power"],[7,"power"]],"drum":"gamelan","melodi":"gamelan","pad":"gamelan","bass":"gamelan","energi":0.5,"densitas":0.6,"arpeggio":1,"swing":0.0,"bass_pola":"dasar"},{"slug":"gamelan-pelog","nama":"Gamelan Pelog (pendekatan)","keterangan":"Pendekatan pelog, suasana khidmat.","tempo":72,"kunci":60,"skala":"pelog-pendekatan","progresi":[[0,"power"],[8,"power"],[3,"power"],[7,"power"]],"drum":"gamelan","melodi":"gamelan","pad":"gamelan","bass":"gamelan","energi":0.4,"densitas":0.5,"arpeggio":1,"swing":0.0,"bass_pola":"dasar"},{"slug":"jazz-lounge","nama":"Jazz Lounge","keterangan":"Piano jazzy, walking bass, ride.","tempo":104,"kunci":65,"skala":"dorian","progresi":[[0,"min7"],[7,"dom7"],[0,"min7"],[5,"dom7"]],"drum":"jazz","melodi":"piano","pad":"pad","bass":"bass","energi":0.55,"densitas":0.6,"arpeggio":0,"swing":0.22,"bass_pola":"jalan"},{"slug":"ambient-awan","nama":"Ambient Awan","keterangan":"Pad panjang tanpa drum, meditasi.","tempo":56,"kunci":60,"skala":"mayor","progresi":[[0,"add9"],[5,"maj7"],[9,"min9"],[7,"sus4"]],"drum":"tanpa","melodi":"bell","pad":"pad","bass":"bass","energi":0.2,"densitas":0.25,"arpeggio":0,"swing":0.0,"bass_pola":"dasar"},{"slug":"trailer-tegang","nama":"Trailer Tegang","keterangan":"Denyut trailer + brass pendek.","tempo":100,"kunci":55,"skala":"minor","progresi":[[0,"min"],[0,"min"],[1,"maj"],[0,"min"]],"drum":"trailer","melodi":"brass","pad":"strings","bass":"bass","energi":0.9,"densitas":0.35,"arpeggio":0,"swing":0.0,"bass_pola":"denyut"},{"slug":"korporat-maju","nama":"Korporat Maju","keterangan":"Presentasi bisnis optimis.","tempo":108,"kunci":60,"skala":"mayor","progresi":[[0,"maj"],[5,"maj"],[9,"min"],[7,"maj"]],"drum":"pop","melodi":"piano","pad":"pad","bass":"bass","energi":0.6,"densitas":0.5,"arpeggio":1,"swing":0.0,"bass_pola":"dasar"},{"slug":"berita-tegas","nama":"Berita Tegas","keterangan":"Denyut berita + brass.","tempo":120,"kunci":62,"skala":"minor","progresi":[[0,"min"],[0,"min"],[10,"maj"],[0,"min"]],"drum":"elektronik","melodi":"brass","pad":"synth","bass":"bass","energi":0.8,"densitas":0.4,"arpeggio":0,"swing":0.0,"bass_pola":"denyut"},{"slug":"olahraga-energi","nama":"Olahraga Energi","keterangan":"Rock-ish power chord cepat.","tempo":140,"kunci":64,"skala":"pentatonik-minor","progresi":[[0,"power"],[0,"power"],[10,"power"],[5,"power"]],"drum":"pop","melodi":"synth","pad":"synth","bass":"bass-synth","energi":0.95,"densitas":0.6,"arpeggio":0,"swing":0.0,"bass_pola":"denyut"},{"slug":"romantis-lembut","nama":"Romantis Lembut","keterangan":"Strings + piano manis.","tempo":70,"kunci":65,"skala":"mayor","progresi":[[0,"maj7"],[9,"min7"],[2,"min7"],[7,"dom7"]],"drum":"lembut","melodi":"piano","pad":"strings","bass":"bass","energi":0.35,"densitas":0.5,"arpeggio":0,"swing":0.0,"bass_pola":"dasar"},{"slug":"horor-mencekam","nama":"Horor Mencekam","keterangan":"Disonan pelan, bell jauh.","tempo":60,"kunci":57,"skala":"minor","progresi":[[0,"min"],[6,"dim"],[0,"min"],[1,"maj"]],"drum":"tanpa","melodi":"bell","pad":"strings","bass":"bass","energi":0.35,"densitas":0.22,"arpeggio":0,"swing":0.0,"bass_pola":"dasar"},{"slug":"petualangan","nama":"Petualangan","keterangan":"Melodi heroik pentatonik.","tempo":116,"kunci":62,"skala":"pentatonik-mayor","progresi":[[0,"maj"],[7,"maj"],[9,"min"],[5,"maj"]],"drum":"pop","melodi":"brass","pad":"strings","bass":"bass","energi":0.8,"densitas":0.6,"arpeggio":0,"swing":0.0,"bass_pola":"dasar"},{"slug":"funk-groove","nama":"Funk Groove","keterangan":"Bass funk + drum rapat.","tempo":102,"kunci":57,"skala":"dorian","progresi":[[0,"min7"],[0,"min7"],[3,"maj7"],[0,"min7"]],"drum":"funk","melodi":"pluck","pad":"pad","bass":"bass-synth","energi":0.8,"densitas":0.5,"arpeggio":0,"swing":0.0,"bass_pola":"funk"},{"slug":"reggae-santai","nama":"Reggae Santai","keterangan":"Offbeat santai pantai.","tempo":76,"kunci":60,"skala":"mayor","progresi":[[0,"maj"],[5,"maj"],[7,"maj"],[5,"maj"]],"drum":"reggae","melodi":"organ","pad":"organ","bass":"bass","energi":0.5,"densitas":0.45,"arpeggio":0,"swing":0.0,"bass_pola":"dasar"},{"slug":"waltz-klasik","nama":"Waltz Klasik","keterangan":"3/4 anggun piano+strings.","tempo":132,"kunci":65,"skala":"mayor","progresi":[[0,"maj"],[7,"dom7"],[0,"maj"],[5,"maj"]],"drum":"waltz","melodi":"piano","pad":"strings","bass":"bass","energi":0.5,"densitas":0.55,"arpeggio":0,"swing":0.0,"bass_pola":"dasar"},{"slug":"kotak-musik","nama":"Kotak Musik","keterangan":"Music box pengantar tidur.","tempo":84,"kunci":72,"skala":"pentatonik-mayor","progresi":[[0,"maj"],[9,"min"],[5,"maj"],[7,"maj"]],"drum":"tanpa","melodi":"kotak-musik","pad":"sine","bass":"bass","energi":0.25,"densitas":0.55,"arpeggio":1,"swing":0.0,"bass_pola":"dasar"},{"slug":"timur-tengah","nama":"Hijaz Timur","keterangan":"Skala hijaz + perkusi ringan.","tempo":96,"kunci":62,"skala":"hijaz","progresi":[[0,"min"],[0,"min"],[5,"min"],[7,"maj"]],"drum":"lembut","melodi":"flute","pad":"strings","bass":"bass","energi":0.55,"densitas":0.6,"arpeggio":0,"swing":0.0,"bass_pola":"dasar"},{"slug":"blues-santai","nama":"Blues Santai","keterangan":"Blues 12-bar ringkas.","tempo":92,"kunci":57,"skala":"blues","progresi":[[0,"dom7"],[5,"dom7"],[0,"dom7"],[7,"dom7"]],"drum":"jazz","melodi":"gitar","pad":"pad","bass":"bass","energi":0.6,"densitas":0.55,"arpeggio":0,"swing":0.2,"bass_pola":"jalan"},{"slug":"koor-syahdu","nama":"Koor Syahdu","keterangan":"Pad koor + organ, khidmat.","tempo":66,"kunci":60,"skala":"mayor","progresi":[[0,"maj"],[5,"maj"],[0,"maj"],[7,"dom7"]],"drum":"tanpa","melodi":"flute","pad":"koor","bass":"organ","energi":0.3,"densitas":0.35,"arpeggio":0,"swing":0.0,"bass_pola":"dasar"}],"JINGLE":[{"slug":"naik-cerah","nama":"Naik Cerah","keterangan":"Empat nada naik optimis.","motif":[[0,0,0.18],[4,0.18,0.18],[7,0.36,0.18],[12,0.54,0.46]],"timbre":"bell","pad":"pad"},{"slug":"logo-lembut","nama":"Logo Lembut","keterangan":"Dua nada + pad hangat.","motif":[[7,0,0.3],[12,0.3,0.7]],"timbre":"piano","pad":"pad"},{"slug":"teknologi","nama":"Teknologi","keterangan":"Arpeggio synth digital.","motif":[[0,0,0.14],[7,0.14,0.14],[12,0.28,0.14],[16,0.42,0.58]],"timbre":"synth","pad":"synth"},{"slug":"mewah","nama":"Mewah","keterangan":"Piano+strings elegan.","motif":[[12,0,0.25],[11,0.25,0.2],[7,0.45,0.55]],"timbre":"piano","pad":"strings"},{"slug":"anak-ceria","nama":"Anak Ceria","keterangan":"Marimba melompat.","motif":[[0,0,0.15],[7,0.15,0.15],[4,0.3,0.15],[12,0.45,0.55]],"timbre":"marimba","pad":"organ"},{"slug":"berita","nama":"Berita","keterangan":"Brass tegas dua pukulan.","motif":[[0,0,0.2],[0,0.22,0.18],[7,0.42,0.58]],"timbre":"brass","pad":"synth"},{"slug":"olahraga","nama":"Olahraga","keterangan":"Power naik cepat.","motif":[[0,0,0.16],[0,0.16,0.16],[7,0.32,0.16],[12,0.48,0.52]],"timbre":"synth","pad":"synth"},{"slug":"sinematik","nama":"Sinematik","keterangan":"Brass+strings megah.","motif":[[0,0,0.35],[7,0.35,0.65]],"timbre":"brass","pad":"strings"},{"slug":"gamelan-logo","nama":"Gamelan Logo","keterangan":"Metalofon + gong akhir.","motif":[[7,0,0.2],[9,0.2,0.2],[12,0.4,0.6]],"timbre":"gamelan","pad":"gamelan"},{"slug":"jazz-logo","nama":"Jazz Logo","keterangan":"Piano swing santai.","motif":[[4,0,0.2],[7,0.25,0.2],[11,0.5,0.5]],"timbre":"piano","pad":"pad"},{"slug":"elektronik-logo","nama":"Elektronik Logo","keterangan":"Pluck digital.","motif":[[12,0,0.15],[7,0.15,0.15],[12,0.3,0.7]],"timbre":"pluck","pad":"synth"},{"slug":"akustik-logo","nama":"Akustik Logo","keterangan":"Petikan gitar hangat.","motif":[[0,0,0.2],[4,0.2,0.2],[7,0.4,0.6]],"timbre":"gitar","pad":"pad"},{"slug":"korporat","nama":"Korporat","keterangan":"Percaya diri, bersih.","motif":[[0,0,0.22],[7,0.22,0.22],[12,0.44,0.56]],"timbre":"piano","pad":"pad"},{"slug":"permainan","nama":"Permainan","keterangan":"Kotak musik playful.","motif":[[12,0,0.14],[16,0.14,0.14],[19,0.28,0.14],[24,0.42,0.58]],"timbre":"kotak-musik","pad":"sine"}],"SFX":{"klik":"Klik tombol mekanik","pop":"Pop gelembung","whoosh":"Whoosh transisi","ding":"Ding lonceng kecil","sukses":"Sukses tiga nada naik","gagal":"Gagal turun","notifikasi":"Notifikasi dua nada","ketik":"Ketik papan ketik","langkah":"Langkah kaki","petir":"Petir menggelegar","lonceng":"Lonceng besar","koin":"Koin permainan","pintu":"Pintu berderit+tutup","kaca":"Kaca pecah","ledakan":"Ledakan","laser":"Laser sci-fi","lompat":"Lompat kartun","sirene":"Sirene dua nada","klakson":"Klakson mobil","bel":"Bel sepeda","tepuk":"Tepuk tangan","desis":"Desis semprotan","gelembung":"Gelembung air","detak-jantung":"Detak jantung","alarm":"Alarm berdering","kamera-rana":"Rana kamera","ritsleting":"Ritsleting","kertas":"Kertas diremas","tetes-air":"Tetes air","angin-kencang":"Angin kencang","gemuruh":"Gemuruh rendah","peluit":"Peluit wasit","sorak":"Sorak penonton","denting-logam":"Denting logam"},"UI":{"ui-klik":"Klik UI","ui-sentuh":"Sentuh lembut","ui-buka":"Buka panel","ui-tutup":"Tutup panel","ui-sukses":"Sukses UI","ui-gagal":"Gagal UI","ui-notifikasi":"Notifikasi UI","ui-kirim":"Kirim pesan","ui-terima":"Terima pesan","ui-hapus":"Hapus","ui-pilih":"Pilih item","ui-geser":"Geser halaman","ui-muat":"Memuat","ui-selesai":"Selesai"},"AMBIENCE":{"hujan":"Hujan deras + tetes acak","hutan":"Hutan + kicau burung sintesis","kota":"Kota + kendaraan lewat","kafe":"Kafe + gumam + denting cangkir","laut":"Ombak laut bergulung","angin":"Angin berdesau","malam-jangkrik":"Malam + jangkrik","sungai":"Sungai mengalir","api-unggun":"Api unggun + letupan kayu","kantor":"Kantor + ketik jauh","badai":"Badai + petir jauh","stasiun":"Stasiun + pengumuman dengung jauh"},"DURASI_SFX":{"klik":0.12,"pop":0.25,"whoosh":0.7,"ding":0.8,"sukses":0.9,"gagal":0.8,"notifikasi":0.7,"ketik":1.6,"langkah":2.2,"petir":2.5,"lonceng":2.4,"koin":0.5,"pintu":1.4,"kaca":1.0,"ledakan":1.8,"laser":0.45,"lompat":0.4,"sirene":1.8,"klakson":0.8,"bel":0.9,"tepuk":1.8,"desis":1.2,"gelembung":1.6,"detak-jantung":2.6,"alarm":1.6,"kamera-rana":0.3,"ritsleting":0.8,"kertas":1.4,"tetes-air":2.0,"angin-kencang":2.5,"gemuruh":2.5,"peluit":0.9,"sorak":2.2,"denting-logam":1.2},"DURASI_UI":{"ui-klik":0.35,"ui-sentuh":0.35,"ui-buka":0.35,"ui-tutup":0.35,"ui-sukses":0.8,"ui-gagal":0.6,"ui-notifikasi":0.35,"ui-kirim":0.35,"ui-terima":0.35,"ui-hapus":0.35,"ui-pilih":0.35,"ui-geser":0.4,"ui-muat":0.8,"ui-selesai":0.35}};
  var KATEGORI = ["musik", "jingle", "sfx", "ui", "ambience"];
  var LABEL = { musik: "Musik", jingle: "Jingle", sfx: "SFX", ui: "Suara UI", ambience: "Ambience" };

  /* ---------- RNG seed deterministik ---------- */
  function buatRng(seed) {
    var a = (seed >>> 0) || 1;
    function next() {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    return {
      random: next,
      uniform: function (lo, hi) { return lo + next() * (hi - lo); },
      randint: function (lo, hi) { return lo + Math.floor(next() * (hi - lo + 1)); },
      choice: function (arr) { return arr[Math.floor(next() * arr.length)]; }
    };
  }

  /* ---------- SHA-256 kecil (motif brand sama dgn mesin asli) ---------- */
  function sha256Bytes(teks) {
    var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    var bytes = [];
    var utf8 = unescape(encodeURIComponent(teks));
    for (var i = 0; i < utf8.length; i++) bytes.push(utf8.charCodeAt(i));
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (var j = 7; j >= 0; j--) bytes.push(Math.floor(bitLen / Math.pow(2, j * 8)) & 0xff);
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    function rr(x, n) { return (x >>> n) | (x << (32 - n)); }
    for (var blok = 0; blok < bytes.length; blok += 64) {
      var w = new Array(64);
      for (var t = 0; t < 16; t++)
        w[t] = (bytes[blok + t * 4] << 24) | (bytes[blok + t * 4 + 1] << 16) |
               (bytes[blok + t * 4 + 2] << 8) | bytes[blok + t * 4 + 3];
      for (t = 16; t < 64; t++) {
        var s0 = rr(w[t - 15], 7) ^ rr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        var s1 = rr(w[t - 2], 17) ^ rr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (t = 0; t < 64; t++) {
        var S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[t] + w[t]) | 0;
        var S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H = [(H[0] + a) | 0, (H[1] + b) | 0, (H[2] + c) | 0, (H[3] + d) | 0,
           (H[4] + e) | 0, (H[5] + f) | 0, (H[6] + g) | 0, (H[7] + h) | 0];
    }
    var out = [];
    H.forEach(function (x) { for (var s = 24; s >= 0; s -= 8) out.push((x >>> s) & 0xff); });
    return out;
  }
  function motifDariNama(nama) {
    var h = sha256Bytes(String(nama).trim().toLowerCase());
    var tangga = [0, 2, 4, 7, 9, 12, 14, 16];
    var nada = h.slice(0, 4).map(function (b) { return tangga[b % tangga.length]; });
    nada.push(12);
    var motif = [], posisi = 0;
    nada.forEach(function (n, i) {
      var panjang = i < nada.length - 1 ? 0.14 : 0.44;
      motif.push([n, posisi, panjang]); posisi += 0.14;
    });
    return motif;
  }

  /* ---------- sintesis inti (port preset.py) ---------- */
  function freq(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }
  function tambahNada(L, R, rate, mulai, durasi, midi, vel, timbre, pan, glideKe, vibrato) {
    var t = DATA.TIMBRE[timbre]; if (!t) return;
    var a = t.adsr[0], d = t.adsr[1], s = t.adsr[2], r = t.adsr[3];
    var n = Math.floor(durasi * rate), awal = Math.floor(mulai * rate);
    var f0 = freq(midi), f1 = glideKe != null ? freq(glideKe) : f0;
    pan = pan || 0;
    var gl = vel * Math.cos((pan + 1) * Math.PI / 4);
    var gr = vel * Math.sin((pan + 1) * Math.PI / 4);
    var cerah = t.cerah, yl = 0, yr = 0, fase = 0;
    var totalHarm = t.harm.reduce(function (x, h) { return x + h[1]; }, 0);
    for (var i = 0; i < n; i++) {
      var idx = awal + i; if (idx >= L.length) break;
      if (idx < 0) continue;
      var x = i / rate, env;
      if (x < a) env = a ? x / a : 1;
      else if (x < a + d) env = d ? 1 - (1 - s) * (x - a) / d : s;
      else if (x < durasi - r) env = s;
      else env = r ? s * Math.max(0, durasi - x) / r : 0;
      var fr = f0 * Math.pow(f1 / f0, i / Math.max(1, n));
      if (vibrato) fr *= 1 + vibrato * Math.sin(2 * Math.PI * 5.5 * x);
      fase += 2 * Math.PI * fr / rate;
      var v = 0;
      for (var k = 0; k < t.harm.length; k++) v += t.harm[k][1] * Math.sin(fase * t.harm[k][0]);
      v = v / totalHarm * env;
      yl += cerah * (v * gl - yl); yr += cerah * (v * gr - yr);
      L[idx] += yl; R[idx] += yr;
    }
  }
  function tambahNoise(L, R, rate, mulai, durasi, vel, rng, jenis, pan, turun) {
    var n = Math.floor(durasi * rate), awal = Math.floor(mulai * rate);
    pan = pan || 0; jenis = jenis || "putih"; turun = turun || 0;
    var gl = vel * Math.cos((pan + 1) * Math.PI / 4);
    var gr = vel * Math.sin((pan + 1) * Math.PI / 4);
    var lp = 0, hpLalu = 0, cokelat = 0;
    for (var i = 0; i < n; i++) {
      var idx = awal + i; if (idx >= L.length) break;
      if (idx < 0) continue;
      var x = rng.uniform(-1, 1), v;
      if (jenis === "cokelat") { cokelat = (cokelat + 0.02 * x) / 1.02; v = cokelat * 3.5; }
      else if (jenis === "merah-muda") { lp += 0.12 * (x - lp); v = lp * 2.2; }
      else if (jenis === "lp") { lp += 0.25 * (x - lp); v = lp * 1.8; }
      else if (jenis === "hp") { v = (x - hpLalu) * 0.7; hpLalu = x; }
      else if (jenis === "bp") { lp += 0.3 * (x - lp); v = (lp - hpLalu) * 2; hpLalu += 0.05 * (lp - hpLalu); }
      else v = x;
      var env = turun ? Math.exp(-turun * i / rate) : 1;
      if (i < 64) env *= i / 64;
      if (i > n - 256) env *= Math.max(0, (n - i) / 256);
      L[idx] += v * gl * env; R[idx] += v * gr * env;
    }
  }
  function drum(L, R, rate, mulai, jenis, vel, rng) {
    var i, idx, fase, n, awal;
    if (jenis === "kick" || jenis === "taiko") {
      var taiko = jenis === "taiko";
      n = Math.floor((taiko ? 0.7 : 0.22) * rate); awal = Math.floor(mulai * rate); fase = 0;
      for (i = 0; i < n; i++) {
        idx = awal + i; if (idx >= L.length) break;
        var f = taiko ? 55 + 40 * Math.exp(-i / (0.08 * rate))
                      : 45 + 105 * Math.exp(-i / (0.03 * rate));
        fase += 2 * Math.PI * f / rate;
        var v = taiko
          ? (Math.sin(fase) + 0.3 * Math.sin(2 * fase)) * vel * Math.exp(-i / (0.28 * rate))
          : Math.sin(fase) * vel * Math.exp(-i / (0.09 * rate));
        L[idx] += v; R[idx] += v;
      }
      if (taiko) tambahNoise(L, R, rate, mulai, 0.08, vel * 0.3, rng, "lp", 0, 40);
    } else if (jenis === "snare") {
      tambahNoise(L, R, rate, mulai, 0.16, vel * 0.8, rng, "hp", 0, 28);
      tambahNada(L, R, rate, mulai, 0.09, 62, vel * 0.35, "sine");
    } else if (jenis === "hat") tambahNoise(L, R, rate, mulai, 0.05, vel * 0.45, rng, "hp", 0, 90);
    else if (jenis === "hat-buka") tambahNoise(L, R, rate, mulai, 0.3, vel * 0.35, rng, "hp", 0, 14);
    else if (jenis === "gong") {
      tambahNada(L, R, rate, mulai, 1.8, 43, vel, "gamelan");
      tambahNada(L, R, rate, mulai, 1.8, 50, vel * 0.5, "gamelan");
    } else if (jenis === "shaker") tambahNoise(L, R, rate, mulai, 0.09, vel * 0.3, rng, "hp", 0, 45);
    else if (jenis === "rim") tambahNada(L, R, rate, mulai, 0.05, 84, vel * 0.5, "bell");
  }
  function selesai(L, R, rate, loop, fadeN) {
    if (loop && fadeN) {
      var n = L.length - fadeN;
      [L, R].forEach(function (kanal) {
        for (var i = 0; i < fadeN; i++) {
          var x = i / fadeN;
          kanal[i] = kanal[i] * x + kanal[n + i] * (1 - x);
        }
      });
      L = L.slice(0, n); R = R.slice(0, n);
    }
    var peak = 0, i;
    for (i = 0; i < L.length; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
    if (peak > 0) {
      var g = Math.pow(10, -1.2 / 20) / peak;
      for (i = 0; i < L.length; i++) { L[i] *= g; R[i] *= g; }
    }
    return { kiri: L, kanan: R, rate: rate };
  }
  var NADA_NAMA = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function parseKunci(nilai, bawaan) {
    if (nilai == null || nilai === "") return bawaan == null ? 60 : bawaan;
    if (typeof nilai === "number") return Math.floor(nilai);
    var teks = String(nilai).trim();
    if (/^-?\d+$/.test(teks)) return parseInt(teks, 10);
    var huruf = teks[0].toUpperCase();
    if (!(huruf in NADA_NAMA)) throw new Error("Kunci tidak dikenal: " + nilai);
    var pc = NADA_NAMA[huruf], sisa = teks.slice(1);
    if (sisa[0] === "#") { pc += 1; sisa = sisa.slice(1); }
    else if (sisa[0] === "b") { pc -= 1; sisa = sisa.slice(1); }
    var oktaf = 4;
    for (var i = 0; i < sisa.length; i++) if (/\d/.test(sisa[i])) oktaf = +sisa[i];
    return 12 * (oktaf + 1) + pc;
  }

  function buatMusik(p, tempo, kunci, durasi, energi, seed, rate, loop) {
    var rng = buatRng(seed), ketuk = 60 / tempo, bar = ketuk * 4;
    var jumlahBar, durasiEfektif;
    if (loop) { jumlahBar = Math.max(2, Math.round(durasi / bar)); durasiEfektif = jumlahBar * bar; }
    else { jumlahBar = Math.max(1, Math.ceil(durasi / bar)); durasiEfektif = durasi; }
    var fadeN = loop ? Math.floor(Math.min(bar, 0.75) * rate) : 0;
    var totalN = Math.floor(durasiEfektif * rate) + fadeN;
    var L = new Float32Array(totalN), R = new Float32Array(totalN);
    var kejadian = [], skala = DATA.SKALA[p.skala], tangga = [];
    [12, 24].forEach(function (ok) { skala.forEach(function (s) { tangga.push(kunci + ok + s); }); });
    tangga.push(kunci + 36);
    var posisiMelodi = Math.floor(tangga.length / 3);
    var pola = DATA.POLA_DRUM[p.drum], langkah = ketuk / 4;
    for (var b = 0; b < jumlahBar + (loop ? 1 : 0); b++) {
      var awalBar = b * bar;
      if (awalBar >= durasiEfektif + (loop ? fadeN / rate : 0)) break;
      var prog = p.progresi[b % p.progresi.length];
      var akar = kunci + prog[0];
      var nadaAkor = DATA.KUALITAS[prog[1]].map(function (i) { return akar + i; });
      nadaAkor.forEach(function (nada) {
        tambahNada(L, R, rate, awalBar, bar * 1.02, nada + 12, 0.16 + 0.1 * energi, p.pad, -0.15);
        kejadian.push({ mulai: awalBar, durasi: bar, nada: nada + 12, trek: "akor" });
      });
      var s, nada;
      if (p.bass_pola === "denyut") {
        for (s = 0; s < 8; s++) {
          tambahNada(L, R, rate, awalBar + s * ketuk / 2, ketuk / 2, akar - 12, 0.42, p.bass);
          kejadian.push({ mulai: awalBar + s * ketuk / 2, durasi: ketuk / 2, nada: akar - 12, trek: "bass" });
        }
      } else if (p.bass_pola === "jalan") {
        var jalan = prog[1].indexOf("maj") === 0 ? [0, 7, 9, 11] : [0, 7, 10, 11];
        for (s = 0; s < 4; s++) {
          nada = akar - 12 + jalan[s % 4];
          tambahNada(L, R, rate, awalBar + s * ketuk, ketuk * 0.95, nada, 0.4, p.bass);
          kejadian.push({ mulai: awalBar + s * ketuk, durasi: ketuk, nada: nada, trek: "bass" });
        }
      } else if (p.bass_pola === "funk") {
        [0, 3, 6, 8, 11, 14].forEach(function (st) {
          var nd = akar - 12 + (st === 6 || st === 14 ? 12 : 0);
          tambahNada(L, R, rate, awalBar + st * langkah, langkah * 1.8, nd, 0.45, p.bass);
          kejadian.push({ mulai: awalBar + st * langkah, durasi: langkah * 2, nada: nd, trek: "bass" });
        });
      } else {
        [[0, akar - 12], [2, akar - 12], [3, akar - 5]].forEach(function (ps) {
          tambahNada(L, R, rate, awalBar + ps[0] * ketuk, ketuk * 0.95, ps[1], 0.4, p.bass);
          kejadian.push({ mulai: awalBar + ps[0] * ketuk, durasi: ketuk, nada: ps[1], trek: "bass" });
        });
      }
      if (p.arpeggio) {
        var pembagi = p.arpeggio === 2 ? 16 : 8;
        var urutan = nadaAkor.concat([nadaAkor[0] + 12]);
        for (s = 0; s < pembagi; s++) {
          nada = urutan[s % urutan.length] + 12;
          if (Math.floor(s / urutan.length) % 2)
            nada = urutan.slice().reverse()[s % urutan.length] + 12;
          var mulaiA = awalBar + s * bar / pembagi;
          tambahNada(L, R, rate, mulaiA, bar / pembagi * 1.6, nada, 0.14 + 0.12 * energi, p.melodi, 0.25);
          kejadian.push({ mulai: mulaiA, durasi: bar / pembagi, nada: nada, trek: "arpeggio" });
        }
      }
      for (s = 0; s < 8; s++) {
        if (rng.random() > p.densitas * (0.5 + energi)) continue;
        posisiMelodi = Math.max(0, Math.min(tangga.length - 1,
          posisiMelodi + rng.choice([-2, -1, -1, 0, 1, 1, 2, 3])));
        nada = tangga[posisiMelodi];
        if (rng.random() < 0.35) {
          var calon = nadaAkor.map(function (n) { return n + 24; })
            .concat(nadaAkor.map(function (n) { return n + 12; }));
          nada = calon.reduce(function (best, n) {
            return Math.abs(n - nada) < Math.abs(best - nada) ? n : best;
          }, calon[0]);
        }
        var ayun = s % 2 ? p.swing * ketuk / 2 : 0;
        var mulai = awalBar + s * ketuk / 2 + ayun;
        var panjang = ketuk / 2 * rng.choice([1, 1, 1.5, 2]);
        tambahNada(L, R, rate, mulai, panjang, nada, 0.34 + 0.25 * energi, p.melodi, 0.1, null,
          (p.melodi === "strings" || p.melodi === "flute") ? 0.004 : 0);
        kejadian.push({ mulai: mulai, durasi: panjang, nada: nada, trek: "melodi" });
      }
      for (s = 0; s < 16; s++) {
        var mulaiD = awalBar + s * langkah + (p.swing && s % 2 ? p.swing * langkah : 0);
        var velD = 0.35 + 0.55 * energi;
        if (pola[0][s] !== ".") {
          var keras = pola[0][s] === "X";
          var jenis = (p.drum === "trailer" || p.drum === "orkestra") ? "taiko" : "kick";
          if (p.drum === "gamelan" && s === 0) jenis = "gong";
          drum(L, R, rate, mulaiD, jenis, velD * (keras ? 1.15 : 0.9), rng);
          kejadian.push({ mulai: mulaiD, durasi: 0.2, nada: 36, trek: "drum" });
        }
        if (pola[1][s] !== ".") {
          drum(L, R, rate, mulaiD, (p.drum === "jazz" || p.drum === "gamelan") ? "rim" : "snare", velD * 0.8, rng);
          kejadian.push({ mulai: mulaiD, durasi: 0.15, nada: 38, trek: "drum" });
        }
        if (pola[2][s] !== ".") {
          drum(L, R, rate, mulaiD, "hat", velD * 0.7, rng);
          kejadian.push({ mulai: mulaiD, durasi: 0.05, nada: 42, trek: "drum" });
        }
      }
    }
    if (!loop) {
      var fn = Math.min(L.length, Math.floor(0.4 * rate));
      for (var i = 0; i < fn; i++) {
        var g = (fn - i) / fn;
        L[L.length - fn + i] *= g; R[R.length - fn + i] *= g;
      }
    }
    var audio = selesai(L, R, rate, loop, fadeN);
    audio.kejadian = kejadian.filter(function (k) { return k.mulai < durasiEfektif; });
    audio.durasi = durasiEfektif;
    return audio;
  }

  function buatJingle(p, kunci, durasi, energi, seed, rate, namaBrand) {
    var motif = namaBrand ? motifDariNama(namaBrand) : p.motif;
    var L = new Float32Array(Math.floor(durasi * rate));
    var R = new Float32Array(L.length), kejadian = [];
    [kunci, kunci + 4, kunci + 7].forEach(function (nada) {
      tambahNada(L, R, rate, 0, durasi, nada + 12, 0.12 + 0.08 * energi, p.pad, -0.1);
    });
    motif.forEach(function (m) {
      var mulai = m[1] * durasi, dur = Math.max(0.08, m[2] * durasi);
      tambahNada(L, R, rate, mulai, dur, kunci + 12 + m[0], 0.5 + 0.3 * energi, p.timbre, 0.05);
      kejadian.push({ mulai: mulai, durasi: dur, nada: kunci + 12 + m[0], trek: "melodi" });
    });
    tambahNada(L, R, rate, durasi * 0.55, durasi * 0.45, kunci, 0.35, "bass");
    tambahNada(L, R, rate, durasi * 0.8, durasi * 0.2, kunci + 24, 0.18, "bell", 0.3);
    var audio = selesai(L, R, rate, false, 0);
    audio.kejadian = kejadian; audio.durasi = durasi;
    return audio;
  }

  function buatSfx(slug, durasi, energi, seed, rate) {
    var rng = buatRng(seed), d = durasi;
    var L = new Float32Array(Math.floor(d * rate)), R = new Float32Array(L.length);
    var v = 0.55 + 0.4 * energi, t, i;
    function nada(mulai, dur, midi, vel, timbre, pan, glide, vib) {
      tambahNada(L, R, rate, mulai, dur, midi, vel, timbre, pan || 0, glide == null ? null : glide, vib || 0);
    }
    function noise(mulai, dur, vel, jenis, pan, turun) {
      tambahNoise(L, R, rate, mulai, dur, vel, rng, jenis, pan || 0, turun || 0);
    }
    switch (slug) {
      case "klik": case "ui-klik":
        noise(0, 0.03, v, "hp", 0, 120); nada(0, 0.04, 96, v * 0.5, "sine"); break;
      case "pop": nada(0, 0.14, 72, v, "sine", 0, 88); break;
      case "whoosh": case "ui-geser":
        for (i = 0; i < 6; i++) noise(d * i / 8, d / 4, v * (0.4 + i / 8), "bp", -0.7 + i * 0.28); break;
      case "ding": case "ui-notifikasi": case "notifikasi":
        nada(0, d * 0.55, 88, v, "bell");
        if (slug !== "ding") nada(d * 0.35, d * 0.6, 93, v, "bell"); break;
      case "sukses": case "ui-sukses":
        [72, 76, 79, 84].forEach(function (n, j) { nada(j * d / 5, d / 2.5, n, v * 0.8, "bell"); }); break;
      case "gagal": case "ui-gagal":
        nada(0, d * 0.5, 57, v, "synth", 0, 55); nada(d * 0.45, d * 0.55, 53, v, "synth", 0, 50); break;
      case "ketik":
        t = 0; while (t < d - 0.05) { noise(t, 0.025, v * 0.8, "hp", 0, 140); t += rng.uniform(0.07, 0.2); } break;
      case "langkah": {
        t = 0; var sisi = -0.4;
        while (t < d - 0.1) { noise(t, 0.09, v * 0.7, "lp", sisi, 30); sisi = -sisi; t += 0.42; } break;
      }
      case "petir":
        noise(0, 0.12, v, "putih", 0, 8); noise(0.05, d - 0.05, v * 0.9, "cokelat", 0, 1.2); break;
      case "lonceng":
        for (i = 0; i < 3; i++) { nada(i * d / 3, d / 2, 69, v, "bell"); nada(i * d / 3, d / 2, 76, v * 0.5, "bell"); } break;
      case "koin":
        nada(0, 0.12, 95, v, "kotak-musik"); nada(0.09, d - 0.09, 100, v, "kotak-musik"); break;
      case "pintu":
        nada(0, d * 0.7, 66, v * 0.5, "strings", 0, 74, 0.01); noise(d * 0.78, 0.1, v, "lp", 0, 25); break;
      case "kaca":
        noise(0, 0.08, v, "hp", 0, 20);
        for (i = 0; i < 14; i++)
          nada(rng.uniform(0, d * 0.7), 0.25, rng.randint(95, 112), v * 0.35, "bell", rng.uniform(-0.8, 0.8));
        break;
      case "ledakan":
        noise(0, d, v, "cokelat", 0, 1.6); drum(L, R, rate, 0, "taiko", v, rng); break;
      case "laser": nada(0, d, 100, v, "synth", 0, 64); break;
      case "lompat": nada(0, d, 60, v, "sine", 0, 84); break;
      case "sirene": {
        t = 0; var tinggi = true;
        while (t < d) { nada(t, Math.min(0.45, d - t), tinggi ? 81 : 76, v * 0.7, "synth"); tinggi = !tinggi; t += 0.45; }
        break;
      }
      case "klakson": [66, 70].forEach(function (n) { nada(0, d, n, v * 0.7, "brass"); }); break;
      case "bel": for (i = 0; i < 2; i++) nada(i * d / 2.2, d / 2, 98, v, "bell"); break;
      case "tepuk":
        for (i = 0; i < Math.floor(d * 22); i++)
          noise(rng.uniform(0, d - 0.05), 0.05, v * rng.uniform(0.3, 0.8), "bp", rng.uniform(-0.9, 0.9), 60);
        break;
      case "desis": noise(0, d, v * 0.8, "hp", 0, 0.4); break;
      case "gelembung":
        t = 0;
        while (t < d - 0.1) {
          nada(t, 0.12, rng.randint(70, 86), v * 0.6, "sine", rng.uniform(-0.6, 0.6), rng.randint(88, 100));
          t += rng.uniform(0.06, 0.22);
        } break;
      case "detak-jantung":
        t = 0;
        while (t < d - 0.3) { drum(L, R, rate, t, "kick", v, rng); drum(L, R, rate, t + 0.22, "kick", v * 0.7, rng); t += 0.85; }
        break;
      case "alarm":
        t = 0; while (t < d - 0.1) { nada(t, 0.11, 92, v * 0.8, "bell"); t += 0.16; } break;
      case "kamera-rana":
        noise(0, 0.03, v, "hp", 0, 100); noise(0.09, 0.04, v * 0.9, "hp", 0, 80); break;
      case "ritsleting":
        for (i = 0; i < Math.floor(d * 40); i++) noise(i / 40, 0.02, v * 0.5, "hp", 0, 150); break;
      case "kertas":
        for (i = 0; i < Math.floor(d * 9); i++)
          noise(rng.uniform(0, d - 0.1), 0.12, v * rng.uniform(0.3, 0.7), "bp", rng.uniform(-0.7, 0.7), 18);
        break;
      case "tetes-air":
        t = 0;
        while (t < d - 0.15) {
          nada(t, 0.16, 91, v * 0.8, "sine", rng.uniform(-0.6, 0.6), 79);
          t += rng.uniform(0.25, 0.6);
        } break;
      case "angin-kencang":
        for (i = 0; i < 8; i++)
          noise(d * i / 10, d / 4, v * (0.5 + 0.5 * Math.sin(i)), "bp", Math.sin(i * 1.3) * 0.7);
        break;
      case "gemuruh": noise(0, d, v, "cokelat", 0, 0.5); break;
      case "peluit":
        nada(0, d, 100, v * 0.8, "flute", 0, null, 0.02); noise(0, d, v * 0.25, "hp"); break;
      case "sorak":
        noise(0, d, v * 0.7, "bp", 0, 0.25);
        for (i = 0; i < Math.floor(d * 10); i++)
          noise(rng.uniform(0, d - 0.05), 0.05, v * 0.5, "bp", rng.uniform(-0.9, 0.9), 60);
        break;
      case "denting-logam":
        nada(0, d, 93, v, "bell"); nada(0, d, 105, v * 0.4, "bell"); break;
      case "ui-sentuh": nada(0, d, 84, v * 0.7, "sine"); break;
      case "ui-buka": case "ui-kirim": nada(0, d, 76, v * 0.8, "pluck", 0, 88); break;
      case "ui-tutup": case "ui-hapus": nada(0, d, 84, v * 0.8, "pluck", 0, 72); break;
      case "ui-terima":
        nada(0, d * 0.5, 79, v * 0.8, "pluck"); nada(d * 0.4, d * 0.6, 86, v * 0.8, "pluck"); break;
      case "ui-pilih": nada(0, d, 88, v * 0.8, "kotak-musik"); break;
      case "ui-muat":
        [72, 76, 79].forEach(function (n, j) { nada(j * d / 3.2, d / 3, n, v * 0.6, "sine"); }); break;
      case "ui-selesai":
        [79, 84].forEach(function (n, j) { nada(j * d / 2.4, d / 1.8, n, v * 0.8, "bell"); }); break;
      default: throw new Error("SFX/UI tidak dikenal: " + slug);
    }
    var audio = selesai(L, R, rate, false, 0);
    audio.kejadian = []; audio.durasi = d;
    return audio;
  }

  function buatAmbience(slug, durasi, energi, seed, rate, loop) {
    var rng = buatRng(seed);
    var fadeN = loop ? Math.floor(Math.min(1, durasi / 4) * rate) : 0;
    var total = durasi + (loop ? fadeN / rate : 0);
    var n = Math.floor(total * rate);
    var L = new Float32Array(n), R = new Float32Array(n);
    var v = 0.4 + 0.5 * energi, t, i;
    function alas(jenis, vel, lfoHz, lfoDalam) {
      [L, R].forEach(function (kanal) {
        var lp = 0, cokelat = 0, hpLalu = 0, fase = rng.uniform(0, 6.28);
        for (var i2 = 0; i2 < n; i2++) {
          var x = rng.uniform(-1, 1), s;
          if (jenis === "cokelat") { cokelat = (cokelat + 0.02 * x) / 1.02; s = cokelat * 3.5; }
          else if (jenis === "merah-muda") { lp += 0.12 * (x - lp); s = lp * 2.2; }
          else if (jenis === "lp") { lp += 0.2 * (x - lp); s = lp * 1.9; }
          else if (jenis === "bp") { lp += 0.3 * (x - lp); s = (lp - hpLalu) * 2; hpLalu += 0.04 * (lp - hpLalu); }
          else s = x * 0.6;
          var g = vel;
          if (lfoHz) g *= 1 - lfoDalam / 2 + lfoDalam / 2 * Math.sin(2 * Math.PI * lfoHz * i2 / rate + fase);
          kanal[i2] += s * g;
        }
      });
    }
    function nada(mulai, dur, midi, vel, timbre, pan, glide) {
      tambahNada(L, R, rate, mulai, dur, midi, vel, timbre, pan || 0, glide == null ? null : glide, 0);
    }
    function noise(mulai, dur, vel, jenis, pan, turun) {
      tambahNoise(L, R, rate, mulai, dur, vel, rng, jenis, pan || 0, turun || 0);
    }
    switch (slug) {
      case "hujan":
        alas("merah-muda", v * 0.8); alas("hp", v * 0.18); t = 0;
        while (t < total) {
          nada(t, 0.1, rng.randint(88, 100), v * 0.16, "sine", rng.uniform(-0.8, 0.8), rng.randint(76, 86));
          t += rng.uniform(0.05, 0.4);
        } break;
      case "hutan":
        alas("lp", v * 0.22, 0.07, 0.6); t = 0.3;
        while (t < total - 0.4) {
          var dasar = rng.randint(88, 100), jumlah = rng.randint(2, 5);
          for (i = 0; i < jumlah; i++)
            nada(t + i * 0.13, 0.11, dasar + rng.choice([0, 3, 5, 7]), v * 0.3, "flute",
              rng.uniform(-0.8, 0.8), dasar + rng.choice([4, 7, 9]));
          t += rng.uniform(0.8, 2.4);
        } break;
      case "kota":
        alas("cokelat", v * 0.5); alas("bp", v * 0.2); t = 0.5;
        while (t < total - 1.5) {
          for (i = 0; i < 5; i++)
            noise(t + i * 0.22, 0.5, v * (i < 3 ? 0.25 + i * 0.16 : 0.55 - (i - 2) * 0.18), "bp", -0.8 + i * 0.4);
          t += rng.uniform(2.5, 5);
        } break;
      case "kafe":
        alas("bp", v * 0.5, 0.13, 0.5); t = 0.4;
        while (t < total - 0.3) {
          if (rng.random() < 0.5) nada(t, 0.3, rng.randint(96, 106), v * 0.2, "bell", rng.uniform(-0.8, 0.8));
          else noise(t, 0.04, v * 0.3, "hp", rng.uniform(-0.8, 0.8), 90);
          t += rng.uniform(0.5, 1.8);
        } break;
      case "laut": alas("merah-muda", v * 0.9, 0.09, 0.95); alas("hp", v * 0.12, 0.09, 0.8); break;
      case "angin": alas("bp", v * 0.8, 0.06, 0.9); break;
      case "malam-jangkrik":
        alas("lp", v * 0.12);
        [[-0.6, 105], [0.5, 108], [0, 102]].forEach(function (pd) {
          var tt = rng.uniform(0, 0.3);
          while (tt < total - 0.2) {
            for (var k = 0; k < 4; k++) nada(tt + k * 0.07, 0.05, pd[1], v * 0.22, "sine", pd[0]);
            tt += rng.uniform(0.5, 1.1);
          }
        });
        t = 1;
        while (t < total - 0.5) { nada(t, 0.35, 71, v * 0.18, "flute", rng.uniform(-0.6, 0.6)); t += rng.uniform(4, 8); }
        break;
      case "sungai":
        alas("merah-muda", v * 0.7, 0.21, 0.35); alas("hp", v * 0.22); t = 0.2;
        while (t < total) {
          nada(t, 0.09, rng.randint(84, 96), v * 0.12, "sine", rng.uniform(-0.8, 0.8), rng.randint(92, 104));
          t += rng.uniform(0.1, 0.5);
        } break;
      case "api-unggun":
        alas("cokelat", v * 0.45, 0.11, 0.4); t = 0;
        while (t < total) {
          noise(t, 0.03, v * rng.uniform(0.25, 0.8), "hp", rng.uniform(-0.7, 0.7), 110);
          t += rng.uniform(0.02, 0.3);
        } break;
      case "kantor":
        alas("lp", v * 0.16); t = 0.3;
        while (t < total - 0.2) {
          var jk = rng.randint(3, 9);
          for (i = 0; i < jk; i++) noise(t + i * 0.11, 0.025, v * 0.22, "hp", rng.uniform(-0.8, 0.8), 130);
          if (rng.random() < 0.3) nada(t, 0.4, 88, v * 0.12, "bell", rng.uniform(-0.6, 0.6));
          t += rng.uniform(1.2, 3);
        } break;
      case "badai":
        alas("bp", v * 0.9, 0.05, 0.8); alas("merah-muda", v * 0.6); t = rng.uniform(1, 3);
        while (t < total - 2) { noise(t, 2.2, v * 0.8, "cokelat", 0, 1); t += rng.uniform(4, 9); }
        break;
      case "stasiun":
        alas("bp", v * 0.45, 0.09, 0.5); alas("cokelat", v * 0.3); t = 1;
        while (t < total - 1) {
          [79, 76, 72].forEach(function (nd) { nada(t, 0.45, nd, v * 0.22, "bell"); t += 0.4; });
          t += rng.uniform(5, 9);
        } break;
      default: throw new Error("Ambience tidak dikenal: " + slug);
    }
    var audio = selesai(L, R, rate, loop, fadeN);
    audio.kejadian = []; audio.durasi = durasi;
    return audio;
  }

  function daftarPreset(kategori) {
    var hasil = [];
    (kategori ? [kategori] : KATEGORI).forEach(function (kat) {
      if (kat === "musik" || kat === "jingle")
        DATA[kat.toUpperCase()].forEach(function (p) {
          hasil.push({ kategori: kat, slug: p.slug, nama: p.nama, keterangan: p.keterangan });
        });
      else Object.keys(DATA[kat.toUpperCase()]).forEach(function (slug) {
        hasil.push({ kategori: kat, slug: slug, nama: DATA[kat.toUpperCase()][slug],
          keterangan: DATA[kat.toUpperCase()][slug] });
      });
    });
    return hasil;
  }
  function cariPreset(kategori, slug) {
    if (kategori === "musik" || kategori === "jingle")
      return DATA[kategori.toUpperCase()].filter(function (p) { return p.slug === slug; })[0] || null;
    var nama = DATA[kategori.toUpperCase()] && DATA[kategori.toUpperCase()][slug];
    return nama ? { slug: slug, nama: nama, keterangan: nama } : null;
  }
  function cekEnergi(e) {
    if (!(e >= 0 && e <= 1)) throw new Error("Energi harus 0–1.");
    return e;
  }
  /* buat(kategori, slug, {tempo,kunci,durasi,energi,seed,rate,loop,namaBrand})
     Batas sama dengan mesin asli; durasi browser dibatasi 60 dtk agar HP ringan. */
  function buat(kategori, slug, opsi) {
    opsi = opsi || {};
    var rate = opsi.rate || 44100;
    if (rate < 8000 || rate > 48000) throw new Error("Sample rate harus 8000–48000.");
    var seed = Math.floor(opsi.seed == null ? 1 : opsi.seed);
    var p = cariPreset(kategori, slug);
    if (!p) throw new Error("Preset " + kategori + "/" + slug + " tidak ada.");
    var audio, param;
    if (kategori === "musik") {
      var tempo = opsi.tempo || p.tempo;
      if (tempo < 40 || tempo > 200) throw new Error("Tempo harus 40–200 BPM.");
      var kunci = parseKunci(opsi.kunci, p.kunci);
      var durasi = opsi.durasi || 15;
      if (durasi < 2 || durasi > 60) throw new Error("Durasi musik di browser 2–60 detik (mesin asli sampai 180).");
      var energi = cekEnergi(opsi.energi == null ? p.energi : opsi.energi);
      var loop = opsi.loop == null ? true : !!opsi.loop;
      audio = buatMusik(p, tempo, kunci, durasi, energi, seed, rate, loop);
      param = { tempo: tempo, kunci_midi: kunci, durasi_detik: audio.durasi, energi: energi, seed: seed, loop: loop, rate: rate };
    } else if (kategori === "jingle") {
      var durJ = opsi.durasi || 2;
      if (durJ < 0.5 || durJ > 10) throw new Error("Durasi jingle harus 0,5–10 detik.");
      var kunciJ = parseKunci(opsi.kunci, 60);
      var energiJ = cekEnergi(opsi.energi == null ? 0.6 : opsi.energi);
      audio = buatJingle(p, kunciJ, durJ, energiJ, seed, rate, opsi.namaBrand || null);
      param = { kunci_midi: kunciJ, durasi_detik: durJ, energi: energiJ, seed: seed, nama_brand: opsi.namaBrand || "", rate: rate };
    } else if (kategori === "sfx" || kategori === "ui") {
      var bawaan = (kategori === "sfx" ? DATA.DURASI_SFX : DATA.DURASI_UI)[slug];
      var durS = opsi.durasi || bawaan;
      if (durS < 0.05 || durS > 30) throw new Error("Durasi SFX/UI harus 0,05–30 detik.");
      var energiS = cekEnergi(opsi.energi == null ? 0.6 : opsi.energi);
      audio = buatSfx(slug, durS, energiS, seed, rate);
      param = { durasi_detik: durS, energi: energiS, seed: seed, rate: rate };
    } else {
      var durA = opsi.durasi || 20;
      if (durA < 2 || durA > 60) throw new Error("Durasi ambience di browser 2–60 detik (mesin asli sampai 300).");
      var energiA = cekEnergi(opsi.energi == null ? 0.55 : opsi.energi);
      var loopA = opsi.loop == null ? true : !!opsi.loop;
      audio = buatAmbience(slug, durA, energiA, seed, rate, loopA);
      param = { durasi_detik: durA, energi: energiA, seed: seed, loop: loopA, rate: rate };
    }
    return { kategori: kategori, preset: slug, nama: p.nama, audio: audio,
      kejadian: audio.kejadian || [], parameter: param };
  }
  function wavBytes(kiri, kanan, rate) {
    var n = kiri.length, buf = new ArrayBuffer(44 + n * 4), dv = new DataView(buf);
    function tulisStr(off, s) { for (var i = 0; i < s.length; i++) dv.setUint8(off + i, s.charCodeAt(i)); }
    tulisStr(0, "RIFF"); dv.setUint32(4, 36 + n * 4, true); tulisStr(8, "WAVEfmt ");
    dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 2, true);
    dv.setUint32(24, rate, true); dv.setUint32(28, rate * 4, true);
    dv.setUint16(32, 4, true); dv.setUint16(34, 16, true);
    tulisStr(36, "data"); dv.setUint32(40, n * 4, true);
    for (var i = 0; i < n; i++) {
      dv.setInt16(44 + i * 4, Math.max(-1, Math.min(1, kiri[i])) * 32767, true);
      dv.setInt16(46 + i * 4, Math.max(-1, Math.min(1, kanan[i])) * 32767, true);
    }
    return new Uint8Array(buf);
  }

  /* ---------- UI ---------- */
  function mount(el, ctx) {
    var esc = ctx.esc || function (s) { return String(s == null ? "" : s); };
    el.innerHTML =
      '<div class="card"><h3>🎵 Backsound</h3>' +
      '<p class="muted small">102 preset sintesis langsung di HP (musik 28, jingle 14, SFX 34, UI 14, ambience 12), tanpa berkas lagu.</p>' +
      '<label class="small">Kategori</label><select id="bs2-kat">' +
      KATEGORI.map(function (k) { return '<option value="' + k + '">' + LABEL[k] + "</option>"; }).join("") +
      '</select><label class="small">Preset</label><select id="bs2-preset"></select>' +
      '<p class="muted small" id="bs2-ket"></p>' +
      '<label class="small">Volume <span id="bs2-vol-nilai">80%</span></label>' +
      '<input id="bs2-vol" type="range" min="0" max="100" value="80">' +
      '<label class="small">Tempo <span id="bs2-tempo-nilai">100%</span></label>' +
      '<input id="bs2-tempo" type="range" min="50" max="150" value="100">' +
      '<label class="small">Energi <span id="bs2-energi-nilai">bawaan preset</span></label>' +
      '<input id="bs2-energi" type="range" min="0" max="100" value="-1">' +
      '<div style="display:flex;gap:.5rem;flex-wrap:wrap">' +
      '<label class="small" style="flex:1">Durasi (detik)<input id="bs2-durasi" type="number" min="0.1" max="60" step="0.1"></label>' +
      '<label class="small" style="flex:1">Kunci<input id="bs2-kunci" type="text" placeholder="C / F# / Am"></label>' +
      '<label class="small" style="flex:1">Seed<input id="bs2-seed" type="number" value="1"></label></div>' +
      '<label class="small">Nama brand (jingle: motif dari nama)</label>' +
      '<input id="bs2-brand" type="text" placeholder="mis. APEX">' +
      '<label class="small"><input id="bs2-loop" type="checkbox" checked style="width:auto"> Ulang terus (loop)</label>' +
      '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.6rem">' +
      '<button class="btn" id="bs2-putar">▶ Putar</button>' +
      '<button class="btn ghost" id="bs2-stop">■ Berhenti</button>' +
      '<button class="btn ghost" id="bs2-wav">Unduh WAV</button></div>' +
      '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.5rem">' +
      '<button class="btn ghost small" id="bs2-simpan">Simpan proyek</button>' +
      '<button class="btn ghost small" id="bs2-premix">Pre-mix ke video (komputer kantor)</button></div>' +
      '<p class="small" data-status id="bs2-status"></p>' +
      '<div id="bs2-proyek"></div></div>';
    function $(id) { return el.querySelector("#" + id); }
    var ac = null, sumber = null, gain = null, cache = null, cacheKunci = "";
    function status(pesan, err) {
      var s = $("bs2-status"); s.textContent = pesan || "";
      s.className = err ? "err small" : "ok small";
    }
    function isiPreset() {
      var kat = $("bs2-kat").value;
      $("bs2-preset").innerHTML = daftarPreset(kat).map(function (p) {
        return '<option value="' + esc(p.slug) + '">' + esc(p.nama) + "</option>";
      }).join("");
      segarkanKet();
    }
    function pilihan() {
      var kat = $("bs2-kat").value, slug = $("bs2-preset").value;
      var p = cariPreset(kat, slug);
      var faktorTempo = (+$("bs2-tempo").value) / 100;
      var energiMentah = +$("bs2-energi").value;
      var opsi = {
        durasi: parseFloat($("bs2-durasi").value) || undefined,
        kunci: $("bs2-kunci").value.trim() || undefined,
        seed: parseInt($("bs2-seed").value, 10) || 1,
        energi: energiMentah < 0 ? undefined : energiMentah / 100,
        loop: $("bs2-loop").checked,
        namaBrand: kat === "jingle" ? ($("bs2-brand").value.trim() || undefined) : undefined
      };
      if (kat === "musik" && p) opsi.tempo = Math.round(p.tempo * faktorTempo);
      return { kat: kat, slug: slug, opsi: opsi, faktorTempo: faktorTempo };
    }
    function segarkanKet() {
      var kat = $("bs2-kat").value, p = cariPreset(kat, $("bs2-preset").value);
      if (!p) return;
      var ekstra = kat === "musik" ? " Tempo bawaan " + p.tempo + " BPM." : "";
      $("bs2-ket").textContent = p.keterangan + ekstra;
      if (!$("bs2-durasi").value)
        $("bs2-durasi").placeholder = kat === "musik" ? "15" : kat === "jingle" ? "2"
          : kat === "ambience" ? "20" : String((kat === "sfx" ? DATA.DURASI_SFX : DATA.DURASI_UI)[p.slug]);
    }
    function render() {
      var pil = pilihan();
      var kunci = JSON.stringify(pil);
      if (cache && cacheKunci === kunci) return cache;
      status("Mensintesis…");
      cache = buat(pil.kat, pil.slug, pil.opsi);
      cacheKunci = kunci;
      return cache;
    }
    function berhenti() {
      if (sumber) { try { sumber.stop(); } catch (e) {} sumber.disconnect(); sumber = null; }
    }
    function putar() {
      try {
        var hasil = render();
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) throw new Error("WebAudio tidak tersedia di browser ini.");
        if (!ac) { ac = new AC(); gain = ac.createGain(); gain.connect(ac.destination); }
        if (ac.state === "suspended") ac.resume();
        berhenti();
        var buf = ac.createBuffer(2, hasil.audio.kiri.length, hasil.audio.rate);
        buf.copyToChannel(hasil.audio.kiri, 0);
        buf.copyToChannel(hasil.audio.kanan, 1);
        sumber = ac.createBufferSource();
        sumber.buffer = buf;
        sumber.loop = $("bs2-loop").checked;
        /* tempo non-musik lewat playbackRate; musik sudah di tempo render */
        sumber.playbackRate.value = hasil.kategori === "musik" ? 1 : pilihan().faktorTempo;
        gain.gain.value = (+$("bs2-vol").value) / 100;
        sumber.connect(gain);
        sumber.onended = function () { if (!sumber || !sumber.loop) status("Selesai."); };
        sumber.start();
        status("Memutar " + hasil.nama + " (" + hasil.audio.durasi.toFixed(1) + " dtk" +
          (sumber.loop ? ", loop" : "") + ").");
      } catch (e) { status(e.message, true); }
    }
    $("bs2-kat").addEventListener("change", isiPreset);
    $("bs2-preset").addEventListener("change", segarkanKet);
    $("bs2-vol").addEventListener("input", function () {
      $("bs2-vol-nilai").textContent = this.value + "%";
      if (gain) gain.gain.value = (+this.value) / 100;
    });
    $("bs2-tempo").addEventListener("input", function () {
      $("bs2-tempo-nilai").textContent = this.value + "%";
    });
    $("bs2-energi").addEventListener("input", function () {
      $("bs2-energi-nilai").textContent = +this.value < 0 ? "bawaan preset" : this.value + "%";
    });
    $("bs2-putar").addEventListener("click", putar);
    $("bs2-stop").addEventListener("click", function () { berhenti(); status("Berhenti."); });
    $("bs2-wav").addEventListener("click", function () {
      try {
        var hasil = render();
        var bytes = wavBytes(hasil.audio.kiri, hasil.audio.kanan, hasil.audio.rate);
        ctx.download(new Blob([bytes], { type: "audio/wav" }),
          "backsound-" + hasil.kategori + "-" + hasil.preset + ".wav");
        status("WAV diunduh: " + hasil.nama + " (" + Math.round(bytes.length / 1024) + " KB).");
      } catch (e) { status(e.message, true); }
    });
    function proyekDariPilihan() {
      var pil = pilihan();
      return { kategori: pil.kat, preset: pil.slug, opsi: pil.opsi,
        faktorTempo: pil.faktorTempo, volume: +$("bs2-vol").value,
        waktu: new Date().toISOString() };
    }
    function tampilProyek() {
      ctx.store("backsound").get("proyek").then(function (daftar) {
        daftar = daftar || [];
        $("bs2-proyek").innerHTML = daftar.length
          ? '<p class="small"><b>Proyek tersimpan lokal (' + daftar.length + ")</b></p>" +
            daftar.slice(-8).reverse().map(function (pr, i) {
              return '<p class="small muted">' + esc(pr.kategori) + "/" + esc(pr.preset) +
                " — " + esc(String(pr.waktu || "").slice(0, 16).replace("T", " ")) + "</p>";
            }).join("")
          : "";
      }).catch(function () {});
    }
    $("bs2-simpan").addEventListener("click", function () {
      var proyek = proyekDariPilihan();
      var st = ctx.store("backsound");
      st.get("proyek").then(function (daftar) {
        daftar = (daftar || []).concat([proyek]).slice(-50);
        return st.set("proyek", daftar);
      }).then(function () {
        tampilProyek();
        return ctx.sinkron("backsound").kirim(
          "backsound-" + proyek.kategori + "-" + proyek.preset, proyek)
          .then(function () { status("Proyek tersimpan lokal + tersinkron."); })
          .catch(function (e) { status("Tersimpan lokal. Sinkron gagal: " + e.message, true); });
      }).catch(function (e) { status("Gagal simpan lokal: " + e.message, true); });
    });
    $("bs2-premix").addEventListener("click", function () {
      var proyek = proyekDariPilihan();
      status("Mengirim kerja pre-mix…");
      ctx.kirimKerja("ffmpeg", "Pre-mix backsound " + proyek.kategori + "/" + proyek.preset,
        JSON.stringify({ jenis: "premix-video", proyek: proyek,
          catatan: "Musik disintesis di komputer kantor lalu di-pre-mix ffmpeg " +
            "pelan + ducking di bawah suara utama video. Video sumber dilampirkan " +
            "di komputer kantor; browser tidak menjalankan ffmpeg." }))
        .then(function () {
          status("Kerja pre-mix terkirim ke komputer kantor (ffmpeg). Hasil muncul setelah diproses di sana.");
        })
        .catch(function (e) { status("Gagal kirim kerja: " + e.message, true); });
    });
    isiPreset();
    tampilProyek();
    return function cleanup() {
      berhenti();
      if (ac) { try { ac.close(); } catch (e) {} ac = null; }
    };
  }

  window.ApexMesin2 = window.ApexMesin2 || {};
  window.ApexMesin2.backsound = {
    nama: "Backsound", ikon: "🎵", persen: 65, mount: mount,
    _uji: { DATA: DATA, KATEGORI: KATEGORI, daftarPreset: daftarPreset,
      cariPreset: cariPreset, buat: buat, wavBytes: wavBytes,
      motifDariNama: motifDariNama, parseKunci: parseKunci,
      sha256Bytes: sha256Bytes, buatRng: buatRng }
  };
})();
