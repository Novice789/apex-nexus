"use strict";
/* APEX NEXUS Fase 2 — modul Animasi.
   188 preset + 13 kategori + 62 easing + 12 bentuk logo diekstrak apa adanya
   dari mesin asli ~/workspace/mesin-animasi (3.0.0, animasimesin/preset.py
   dan logo.py) — termasuk 19 Logo Reveal. Pratinjau kanvas per preset,
   rekam WebM, ekspor CSS/JSON/HTML di browser; MP4/GIF berat lewat
   ctx.kirimKerja('ffmpeg') ke komputer kantor. */
(function () {
  var DATA = {"preset":[["gulir-fade","Gulir Memudar","gulir","Elemen memudar masuk saat terlihat ketika digulir.","opacity:0","opacity:1",[0,0,1,0,0],1,0,"",null],["gulir-naik","Gulir Naik","gulir","Elemen naik dari bawah sambil memudar saat digulir.","opacity:0;transform:translateY(48px)","opacity:1;transform:translateY(0)",[0,48,1,0,0],1,0,"",null],["gulir-geser-kiri","Gulir Geser Kiri","gulir","Elemen masuk dari kiri saat digulir.","opacity:0;transform:translateX(-64px)","opacity:1;transform:translateX(0)",[-64,0,1,0,0],1,0,"",null],["gulir-geser-kanan","Gulir Geser Kanan","gulir","Elemen masuk dari kanan saat digulir.","opacity:0;transform:translateX(64px)","opacity:1;transform:translateX(0)",[64,0,1,0,0],1,0,"",null],["gulir-zoom","Gulir Zoom","gulir","Elemen membesar dari kecil saat digulir.","opacity:0;transform:scale(.82)","opacity:1;transform:scale(1)",[0,0,0.82,0,0],1,0,"",null],["gulir-putar","Gulir Putar","gulir","Elemen berputar masuk sambil membesar saat digulir.","opacity:0;transform:rotate(-8deg) scale(.9)","opacity:1;transform:rotate(0) scale(1)",[0,0,0.9,-8,0],1,0,"",null],["gulir-stagger","Gulir Berurutan (Stagger)","gulir","Anak elemen muncul satu-satu berurutan saat digulir; jeda antar anak diatur dari jeda proyek.","opacity:0;transform:translateY(32px)","opacity:1;transform:translateY(0)",[0,32,1,0,0],1,0,"stagger",null],["gulir-parallax","Gulir Parallax","gulir","Latar bergerak lebih lambat dari isi saat digulir (JS rAF).","transform:translateY(-24px)","transform:translateY(24px)",[0,-24,1,0,1],1,0,"parallax",null],["gulir-kemajuan","Garis Kemajuan Gulir","gulir","Garis cyan di atas halaman memanjang mengikuti posisi gulir.","transform:scaleX(0)","transform:scaleX(1)",[0,0,0,0,1],1,0,"kemajuan",null],["ui-tombol","Tombol Memantul","antarmuka","Tombol membesar halus saat disentuh/ditekan.","transform:scale(1)","transform:scale(1.06)",[0,0,1,0,1],0,0,"hover",null],["ui-kartu","Kartu Terangkat","antarmuka","Kartu naik dan bayangannya dalam saat diarahkan/disentuh.","transform:translateY(0);box-shadow:0 2px 8px rgba(0,0,0,.25)","transform:translateY(-6px);box-shadow:0 16px 32px rgba(0,0,0,.4)",[0,6,1,0,1],0,0,"hover",null],["ui-modal","Modal Muncul","antarmuka","Jendela modal membesar dari tengah sambil memudar.","opacity:0;transform:scale(.92) translateY(12px)","opacity:1;transform:scale(1) translateY(0)",[0,12,0.92,0,0],0,0,"",null],["ui-drawer","Drawer Geser","antarmuka","Panel samping meluncur masuk dari tepi.","transform:translateX(-100%)","transform:translateX(0)",[-320,0,1,0,1],0,0,"",null],["ui-tab","Tab Bergeser","antarmuka","Isi tab bergeser masuk dari samping.","opacity:0;transform:translateX(28px)","opacity:1;transform:translateX(0)",[28,0,1,0,0],0,0,"",null],["ui-toast","Toast Meluncur","antarmuka","Pemberitahuan kecil meluncur naik dari bawah.","opacity:0;transform:translateY(24px)","opacity:1;transform:translateY(0)",[0,24,1,0,0],0,0,"",null],["ui-skeleton","Skeleton Berkilau","antarmuka","Placeholder loading berkilau berjalan selama data dimuat.","background-position:-200% 0","background-position:200% 0",[0,0,1,0,1],0,1,"skeleton",null],["ui-halaman","Transisi Halaman","antarmuka","Halaman baru memudar masuk sambil naik sedikit.","opacity:0;transform:translateY(16px)","opacity:1;transform:translateY(0)",[0,16,1,0,0],0,0,"",null],["ui-tarik-segar","Tarik untuk Segarkan","antarmuka","Indikator pull-to-refresh: lingkaran berputar saat ditarik.","transform:rotate(0deg) scale(.8);opacity:.4","transform:rotate(360deg) scale(1);opacity:1",[0,0,0.8,0,0.4],0,1,"putar-penuh",null],["ui-shimmer","Shimmer Pemuatan","antarmuka","Kilau shimmer menyapu kartu placeholder saat data dimuat.","background-position:-200% 0;opacity:.7","background-position:200% 0;opacity:1",[0,0,1,0,0.7],0,1,"skeleton",null],["ui-konfeti","Konfeti Perayaan","antarmuka","Ledakan konfeti warna-warni untuk momen berhasil (kanvas JS).","opacity:0;transform:scale(.6)","opacity:1;transform:scale(1)",[0,0,0.6,0,0],0,0,"konfeti",null],["ui-progres","Bilah Kemajuan","antarmuka","Bilah progres memanjang halus dari 0 ke penuh.","transform:scaleX(0)","transform:scaleX(1)",[0,0,0,0,1],0,0,"progres",null],["ui-akordion","Akordion Terbuka","antarmuka","Isi akordion/FAQ membuka halus ke bawah sambil memudar.","opacity:0;transform:translateY(-10px) scaleY(.96)","opacity:1;transform:translateY(0) scaleY(1)",[0,-10,0.96,0,0],0,0,"",null],["ui-korsel","Korsel Bergeser","antarmuka","Slide korsel/carousel bergeser masuk dari kanan.","opacity:0;transform:translateX(56px) scale(.98)","opacity:1;transform:translateX(0) scale(1)",[56,0,0.98,0,0],0,0,"",null],["ikon-garis","Logo Garis Menggambar","ikon","Garis logo SVG menggambar dirinya sendiri (stroke-dashoffset).","stroke-dashoffset:1000","stroke-dashoffset:0",[0,0,1,0,1],0,0,"garis",null],["ikon-denyut","Ikon Berdenyut","ikon","Ikon/logo berdenyut membesar-mengecil berulang.","transform:scale(1)","transform:scale(1.12)",[0,0,1,0,1],0,1,"bolak-balik",null],["ikon-putar","Ikon Berputar","ikon","Ikon/logo berputar penuh berulang (spinner/logo hidup).","transform:rotate(0deg)","transform:rotate(360deg)",[0,0,1,0,1],0,1,"putar-penuh",null],["ikon-morph","Morphing Bentuk","ikon","Bentuk berubah halus: sudut dan skala bergeser (morph sederhana).","border-radius:18% 82% 30% 70%/60% 30% 70% 40%;transform:scale(1)","border-radius:60% 40% 70% 30%/40% 65% 35% 60%;transform:scale(1.08)",[0,0,1,0,1],0,1,"bolak-balik",null],["teks-ketik","Teks Mengetik","teks","Teks muncul seperti diketik dengan kursor berkedip.","width:0","width:100%",[0,0,1,0,1],0,0,"ketik",null],["teks-huruf","Huruf Berurutan","teks","Huruf judul muncul satu-satu naik berurutan.","opacity:0;transform:translateY(14px)","opacity:1;transform:translateY(0)",[0,14,1,0,0],0,0,"huruf",null],["teks-sorotan","Sorotan Berjalan","teks","Gradasi cyan berjalan menyapu teks judul.","background-position:0% 50%","background-position:200% 50%",[0,0,1,0,1],0,1,"sorotan",null],["teks-angka","Angka Menghitung","teks","Angka statistik menghitung naik dari nol saat terlihat.","opacity:.4","opacity:1",[0,0,1,0,0.4],0,0,"angka",null],["latar-gradasi","Gradasi Hidup","latar","Gradasi navy-cyan-violet bergerak perlahan.","background-position:0% 50%","background-position:100% 50%",[0,0,1,0,1],0,1,"gradasi",null],["latar-partikel","Partikel Melayang","latar","Titik cahaya kecil melayang naik (kanvas JS ringan).","opacity:.5","opacity:1",[0,-40,1,0,0.5],0,1,"partikel",null],["latar-gelombang","Gelombang","latar","Gelombang SVG bergeser di dasar halaman.","transform:translateX(0)","transform:translateX(-50%)",[-200,0,1,0,1],0,1,"gelombang",null],["latar-bintang","Bintang Berkelip","latar","Bintang kecil berkelip acak di latar gelap.","opacity:.25","opacity:1",[0,0,1,0,0.25],0,1,"bintang",null],["latar-aurora","Aurora APEX","latar","Cahaya aurora cyan-violet menari di atas navy #050B1E.","transform:translate(-6%,-4%) rotate(-4deg);opacity:.55","transform:translate(6%,4%) rotate(4deg);opacity:.9",[-30,-20,1,-4,0.55],0,1,"aurora",null],["gulir-blur","Gulir Blur Masuk","gulir","Elemen masuk dari buram+besar menjadi tajam saat digulir.","opacity:0;filter:blur(14px);transform:scale(1.06)","opacity:1;filter:blur(0);transform:scale(1)",[0,0,1.06,0,0],1,0,"",null],["gulir-klip","Gulir Tirai Klip","gulir","Elemen terungkap tirai clip-path dari bawah saat digulir.","clip-path:inset(100% 0 0 0);opacity:.4","clip-path:inset(0 0 0 0);opacity:1",[0,40,1,0,0.4],1,0,"",null],["gulir-flip-3d","Gulir Flip 3D","gulir","Kartu berputar sumbu X (perspektif 3D) masuk saat digulir.","opacity:0;transform:perspective(700px) rotateX(38deg) translateY(30px)","opacity:1;transform:perspective(700px) rotateX(0) translateY(0)",[0,30,1,0,0],1,0,"",null],["gulir-timeline-css","Gulir Timeline CSS","gulir","Animasi terikat posisi gulir murni CSS (animation-timeline: view()) dengan fallback IntersectionObserver.","opacity:0;transform:translateY(56px) scale(.94)","opacity:1;transform:translateY(0) scale(1)",[0,56,0.94,0,0],1,0,"scroll-driven",null],["gulir-kemajuan-css","Kemajuan Gulir CSS","gulir","Garis kemajuan gulir murni CSS (animation-timeline: scroll()), tanpa JS; fallback JS bila tidak didukung.","transform:scaleX(0)","transform:scaleX(1)",[0,0,0,0,1],1,0,"kemajuan-css",null],["ui-transisi-antar-halaman","Transisi Antar Halaman","antarmuka","View Transitions API: halaman/keadaan berganti dengan morph halus; fallback tukar langsung bila tidak didukung.","opacity:0;transform:translateY(18px) scale(.985)","opacity:1;transform:translateY(0) scale(1)",[0,18,0.985,0,0],0,0,"view-transition",null],["ui-ripple","Ripple Sentuh","antarmuka","Gelombang ripple menyebar dari titik sentuh tombol/kartu.","transform:scale(.96)","transform:scale(1)",[0,0,0.96,0,1],0,0,"ripple",null],["ui-lembar-bawah","Lembar Bawah (Bottom Sheet)","antarmuka","Panel bawah meluncur naik dengan latar redup; tutup tombol/Esc.","transform:translateY(105%)","transform:translateY(0)",[0,320,1,0,1],0,0,"lembar-bawah",null],["ui-fab","Tombol Aksi Mengembang (FAB)","antarmuka","Tombol aksi utama mengembang memunculkan aksi mini berurutan.","transform:scale(.7) rotate(-30deg);opacity:.5","transform:scale(1) rotate(0);opacity:1",[0,0,0.7,-30,0.5],0,0,"fab",null],["ui-saklar","Saklar Geser (Toggle)","antarmuka","Saklar on/off: kenop meluncur, warna berubah, aria-checked.","transform:translateX(0)","transform:translateX(26px)",[-26,0,1,0,1],0,0,"saklar",null],["ui-indikator-tab","Indikator Tab Meluncur","antarmuka","Garis indikator tab meluncur+melebar mengikuti tab aktif.","transform:translateX(0) scaleX(.6);opacity:.6","transform:translateX(0) scaleX(1);opacity:1",[0,0,0.6,0,0.6],0,0,"indikator-tab",null],["ui-langkah","Langkah Berurutan (Stepper)","antarmuka","Stepper: garis kemajuan memanjang, titik langkah menyala satu-satu.","transform:scaleX(0)","transform:scaleX(1)",[0,0,0,0,1],0,0,"langkah",null],["ui-lencana","Lencana Pop","antarmuka","Lencana angka notifikasi muncul memantul (pop).","transform:scale(0);opacity:0","transform:scale(1);opacity:1",[0,0,0,0,0],0,0,"lencana",[[0,"transform:scale(0);opacity:0"],[60,"transform:scale(1.25);opacity:1"],[80,"transform:scale(.92)"],[100,"transform:scale(1)"]]],["ui-goyang","Goyang Galat (Shake)","antarmuka","Goyangan kiri-kanan untuk galat isian/kata sandi salah.","transform:translateX(0)","transform:translateX(0)",[0,0,1,0,1],0,0,"goyang",[[0,"transform:translateX(0)"],[15,"transform:translateX(-10px)"],[30,"transform:translateX(9px)"],[45,"transform:translateX(-7px)"],[60,"transform:translateX(5px)"],[75,"transform:translateX(-3px)"],[100,"transform:translateX(0)"]]],["ui-balik-kartu","Kartu Balik 3D (Flip)","antarmuka","Kartu berbalik 3D menampilkan sisi belakang saat diklik/diarahkan.","transform:rotateY(0)","transform:rotateY(180deg)",[0,0,1,0,1],0,0,"balik-kartu",null],["ui-miring","Miring 3D Mengikuti Kursor (Tilt)","antarmuka","Kartu miring 3D mengikuti kursor/jari, kembali rata saat lepas.","transform:perspective(700px) rotateX(0) rotateY(0)","transform:perspective(700px) rotateX(6deg) rotateY(-8deg)",[0,0,1,0,1],0,0,"miring",null],["ui-popover","Popover Masuk (@starting-style)","antarmuka","Popover/dialog kecil masuk halus dengan @starting-style + allow-discrete; fallback tampil langsung.","opacity:0;transform:translateY(10px) scale(.96)","opacity:1;transform:translateY(0) scale(1)",[0,10,0.96,0,0],0,0,"popover",null],["ui-grafik-batang","Grafik Batang Tumbuh","antarmuka","Batang grafik tumbuh berurutan dari sumbu bawah.","transform:scaleY(0);opacity:.4","transform:scaleY(1);opacity:1",[0,0,0,0,0.4],0,0,"grafik-batang",null],["ui-marquee","Teks Berjalan (Marquee)","antarmuka","Pita teks/logo berjalan tanpa henti, jeda saat diarahkan.","transform:translateX(0)","transform:translateX(-50%)",[-200,0,1,0,1],0,1,"marquee",null],["loader-titik","Loader Tiga Titik","loader","Tiga titik memantul bergantian selama memuat.","transform:translateY(0);opacity:.5","transform:translateY(-12px);opacity:1",[0,0,1,0,0.5],0,1,"loader-titik",[[0,"transform:translateY(0);opacity:.5"],[40,"transform:translateY(-12px);opacity:1"],[80,"transform:translateY(0);opacity:.5"],[100,"transform:translateY(0);opacity:.5"]]],["loader-batang","Loader Batang Equalizer","loader","Lima batang naik-turun seperti equalizer selama memuat.","transform:scaleY(.3)","transform:scaleY(1)",[0,0,0.3,0,1],0,1,"loader-batang",[[0,"transform:scaleY(.3)"],[50,"transform:scaleY(1)"],[100,"transform:scaleY(.3)"]]],["loader-cincin-ganda","Loader Cincin Ganda","loader","Dua cincin berputar berlawanan arah (loader majemuk).","transform:rotate(0deg)","transform:rotate(360deg)",[0,0,1,0,1],0,1,"loader-cincin",null],["loader-orbit","Loader Orbit","loader","Titik cahaya mengorbit pusat logo selama memuat.","transform:rotate(0deg)","transform:rotate(360deg)",[0,0,1,0,1],0,1,"loader-orbit",null],["loader-majemuk","Loader Majemuk Lengkap","loader","Cincin + tiga titik + bilah kemajuan tersinkron dalam satu loader.","transform:scale(.96);opacity:.7","transform:scale(1);opacity:1",[0,0,0.96,0,0.7],0,1,"loader-majemuk",null],["loader-persen","Loader Persentase","loader","Angka persen + bilah kemajuan menghitung 0 ke 100 saat memuat.","transform:scaleX(0)","transform:scaleX(1)",[0,0,0,0,1],0,0,"loader-persen",null],["ikon-jalur-lanjutan","Jalur SVG Menggambar Lanjutan","ikon","Beberapa jalur SVG menggambar berurutan (pathLength) lalu isian memudar masuk; titik ujung menyala di akhir.","stroke-dashoffset:100","stroke-dashoffset:0",[0,0,1,0,1],0,0,"jalur-lanjutan",null],["ikon-centang","Centang Berhasil Menggambar","ikon","Lingkaran lalu tanda centang menggambar: momen berhasil.","stroke-dashoffset:100","stroke-dashoffset:0",[0,0,1,0,1],0,0,"centang",null],["ikon-bintang-nilai","Bintang Penilaian Terisi","ikon","Bintang penilaian terisi satu-satu (rating) dengan pop.","transform:scale(.6);opacity:.35","transform:scale(1);opacity:1",[0,0,0.6,0,0.35],0,0,"bintang-nilai",null],["ikon-detakan","Detakan Jantung","ikon","Ikon berdetak dua denyut seperti jantung (lub-dub).","transform:scale(1)","transform:scale(1)",[0,0,1,0,1],0,1,"detakan",[[0,"transform:scale(1)"],[14,"transform:scale(1.18)"],[28,"transform:scale(1)"],[42,"transform:scale(1.12)"],[60,"transform:scale(1)"],[100,"transform:scale(1)"]]],["ikon-grafik-garis","Grafik Garis Menggambar","ikon","Garis tren SVG menggambar + area bawahnya memudar masuk.","stroke-dashoffset:100","stroke-dashoffset:0",[0,0,1,0,1],0,0,"grafik-garis",null],["teks-kata","Kata Berurutan","teks","Kata judul muncul satu-satu naik+tajam berurutan (per kata).","opacity:0;transform:translateY(16px);filter:blur(6px)","opacity:1;transform:translateY(0);filter:blur(0)",[0,16,1,0,0],0,0,"kata",null],["teks-putar-kata","Kata Berganti Putar","teks","Kata terakhir judul berganti-ganti (pisahkan dengan | di teks).","opacity:0;transform:translateY(12px)","opacity:1;transform:translateY(0)",[0,12,1,0,0],0,1,"putar-kata",null],["teks-acak","Teks Acak Menetap (Scramble)","teks","Huruf acak berputar lalu menetap jadi teks akhir.","opacity:.5","opacity:1",[0,0,1,0,0.5],0,0,"acak",null],["teks-hitung-mundur","Hitung Mundur + Cincin","teks","Hitung mundur mm:ss dengan cincin kemajuan; angka tujuan = detik.","transform:scale(.94);opacity:.6","transform:scale(1);opacity:1",[0,0,0.94,0,0.6],0,0,"hitung-mundur",null],["teks-garis-bawah","Garis Bawah Tautan","teks","Garis bawah tautan memanjang dari kiri saat diarahkan/fokus.","background-size:0% 2px","background-size:100% 2px",[0,0,1,0,1],0,0,"garis-bawah",null],["latar-jala","Gradasi Jala (Mesh)","latar","Gradasi jala beberapa titik warna bergeser perlahan.","background-position:0% 0%","background-position:100% 100%",[0,0,1,0,1],0,1,"jala",null],["latar-blob","Blob Organik","latar","Gumpalan organik morphing + melayang di latar.","border-radius:42% 58% 63% 37%/45% 42% 58% 55%;transform:translateY(0)","border-radius:58% 42% 37% 63%/55% 58% 42% 45%;transform:translateY(-16px)",[0,0,1,0,1],0,1,"blob",null],["latar-kisi","Kisi Bercahaya","latar","Kisi garis halus dengan sorotan cahaya menyapu perlahan.","background-position:0 0;opacity:.55","background-position:120px 0;opacity:1",[-60,0,1,0,0.55],0,1,"kisi",null],["gestur-swipe-kartu","Swipe Kartu","gestur","Kartu mengikuti jari digeser; lepas melewati ambang = terbang keluar, kurang = kembali. Tombol panah sebagai alternatif.","transform:translateX(0) rotate(0deg);opacity:1","transform:translateX(120%) rotate(8deg);opacity:0",[0,0,1,0,1],0,0,"swipe-kartu",null],["gestur-seret","Seret Bebas (Drag)","gestur","Elemen diseret bebas di dalam panggung (pointer capture, dibatasi tepi); klik ganda mengembalikan ke tengah.","transform:translate(0,0) scale(1)","transform:translate(40px,24px) scale(1.04)",[0,0,1,0,1],0,0,"seret",null],["gestur-cubit","Cubit Zoom (Pinch)","gestur","Dua jari mencubit untuk zoom sederhana (skala 0,5-3x); tombol +/- dan roda Ctrl sebagai alternatif.","transform:scale(1)","transform:scale(1.6)",[0,0,1,0,1],0,0,"cubit",null],["gestur-tekan-lama","Tekan Lama + Cincin","gestur","Tahan untuk mengisi cincin kemajuan sampai aksi terpicu; lepas lebih awal membatalkan.","transform:scale(1)","transform:scale(1.08)",[0,0,1,0,1],0,0,"tekan-lama",null],["fisika-pegas-masuk","Pegas Masuk (Spring)","fisika","Elemen masuk dengan pegas fisik sungguhan (kekakuan/redaman/massa dapat diatur di editor pegas), berayun melewati target lalu tenang.","opacity:0;transform:translateY(48px) scale(.9)","opacity:1;transform:translateY(0) scale(1)",[0,48,0.9,0,0],0,0,"pegas-masuk",null],["fisika-jatuh-pantul","Jatuh Memantul (Gravitasi)","fisika","Elemen jatuh seperti gravitasi lalu memantul di lantai dengan pantulan menyusut.","opacity:0;transform:translateY(-160px)","opacity:1;transform:translateY(0)",[0,-160,1,0,0],0,0,"jatuh-pantul",null],["fisika-magnet","Tombol Magnetik","fisika","Tombol tertarik mengikuti kursor/jari di dekatnya lalu kembali dengan pegas saat penunjuk pergi.","transform:translate(0,0) scale(1)","transform:translate(14px,8px) scale(1.05)",[0,0,1,0,1],0,0,"magnet",null],["fisika-seret-pegas","Seret Berpegas (Inersia)","fisika","Elemen diseret lalu dilepas: meluncur dengan kecepatan lepas dan kembali berpegas ke tengah.","transform:translate(0,0)","transform:translate(60px,0)",[0,0,1,0,1],0,0,"seret-pegas",null],["fisika-partikel-interaktif","Partikel Interaktif","fisika","Jaring partikel kanvas yang menjauh dari penunjuk dan terhubung garis bila berdekatan; sentuh/gerakkan untuk bermain.","opacity:.5","opacity:1",[0,-30,1,0,0.5],0,1,"partikel-interaktif",null],["ikon-morph-jalur","Morphing Jalur SVG","ikon","Bentuk SVG berubah halus lingkaran menjadi bintang dan kembali (interpolasi titik jalur, bukan sekadar border-radius).","transform:scale(.92);opacity:.7","transform:scale(1);opacity:1",[0,0,0.92,0,0.7],0,1,"morph-jalur",null],["ikon-jalur-gerak","Bergerak Mengikuti Jalur","ikon","Elemen berjalan mengikuti jalur lengkung SVG (offset-path dengan fallback getPointAtLength).","transform:translate(0,0);opacity:.6","transform:translate(220px,0);opacity:1",[-110,0,1,0,0.6],0,1,"jalur-gerak",null],["teks-lengkung","Teks Melengkung Berputar","teks","Teks melengkung mengelilingi lingkaran (SVG textPath) dan berputar perlahan, cocok untuk lencana/logo.","transform:rotate(0deg);opacity:.7","transform:rotate(360deg);opacity:1",[0,0,1,0,0.7],0,1,"teks-lengkung",null],["teks-gelombang","Teks Gelombang","teks","Huruf naik-turun bergelombang sinus berurutan.","transform:translateY(0)","transform:translateY(-14px)",[0,0,1,0,1],0,1,"teks-gelombang",null],["ui-flip-tata","FLIP Tata Letak","antarmuka","Urutan kisi berubah (acak/urut) dan tiap kartu meluncur halus ke posisi barunya (teknik FLIP).","transform:translate(0,0);opacity:.7","transform:translate(0,0);opacity:1",[0,0,1,0,0.7],0,0,"flip-tata",null],["ui-mesin-keadaan","Mesin Keadaan Interaktif","antarmuka","Tombol/ikon dengan keadaan diam-diatas-ditekan-memuat-berhasil-galat dan transisi terdefinisi (gaya state machine Rive).","transform:scale(.96);opacity:.8","transform:scale(1);opacity:1",[0,0,0.96,0,0.8],0,0,"mesin-keadaan",null],["gulir-adegan","Adegan Gulir Terpin (Storyboard)","gulir","Adegan berurutan terpin (sticky) berganti mengikuti gulir: penceritaan gulir/storyboard satu layar.","opacity:0;transform:translateY(40px) scale(.96)","opacity:1;transform:translateY(0) scale(1)",[0,40,0.96,0,0],1,0,"adegan-pin",null],["gulir-stagger-kisi","Stagger Kisi dari Tengah","gulir","Kisi 3x3 muncul bergelombang dari tengah ke tepi saat digulir (stagger dua dimensi).","opacity:0;transform:scale(.6)","opacity:1;transform:scale(1)",[0,0,0.6,0,0],1,0,"stagger-kisi",null],["gestur-geser-hapus","Geser untuk Hapus","gestur","Baris daftar digeser kiri membuka latar hapus; melewati ambang = terhapus dengan tombol Urungkan.","transform:translateX(0)","transform:translateX(-100%)",[0,0,1,0,1],0,0,"geser-hapus",null],["perhatian-mantul","Perhatian Memantul","perhatian","Elemen melompat memantul di tempat untuk menarik mata.","transform:translateY(0) scaleY(1)","transform:translateY(0) scaleY(1)",[0,0,1,0,1],0,0,"perhatian",[[0,"transform:translateY(0) scaleY(1)"],[30,"transform:translateY(-26px) scaleY(1.04)"],[50,"transform:translateY(0) scaleY(.92)"],[65,"transform:translateY(-14px)"],[80,"transform:translateY(0) scaleY(.97)"],[100,"transform:translateY(0) scaleY(1)"]]],["perhatian-kedip","Perhatian Berkedip","perhatian","Opacity berkedip cepat seperti lampu peringatan.","opacity:1","opacity:1",[0,0,1,0,1],0,0,"perhatian",[[0,"opacity:1"],[25,"opacity:.15"],[50,"opacity:1"],[75,"opacity:.15"],[100,"opacity:1"]]],["perhatian-denyut","Perhatian Berdenyut","perhatian","Skala berdenyut halus membesar lalu kembali.","transform:scale(1)","transform:scale(1)",[0,0,1,0,1],0,0,"perhatian",[[0,"transform:scale(1)"],[50,"transform:scale(1.09)"],[100,"transform:scale(1)"]]],["perhatian-karet","Perhatian Karet Gelang","perhatian","Meregang-menyusut seperti karet gelang (squash-stretch).","transform:scale(1,1)","transform:scale(1,1)",[0,0,1,0,1],0,0,"perhatian",[[0,"transform:scale(1,1)"],[30,"transform:scale(1.22,.78)"],[45,"transform:scale(.82,1.14)"],[60,"transform:scale(1.1,.92)"],[75,"transform:scale(.96,1.04)"],[100,"transform:scale(1,1)"]]],["perhatian-goyang-x","Perhatian Goyang Mendatar","perhatian","Bergoyang kiri-kanan cepat (shake X).","transform:translateX(0)","transform:translateX(0)",[0,0,1,0,1],0,0,"perhatian",[[0,"transform:translateX(0)"],[15,"transform:translateX(-12px)"],[30,"transform:translateX(11px)"],[45,"transform:translateX(-8px)"],[60,"transform:translateX(6px)"],[75,"transform:translateX(-3px)"],[100,"transform:translateX(0)"]]],["perhatian-goyang-y","Perhatian Goyang Tegak","perhatian","Bergoyang atas-bawah cepat (shake Y).","transform:translateY(0)","transform:translateY(0)",[0,0,1,0,1],0,0,"perhatian",[[0,"transform:translateY(0)"],[15,"transform:translateY(-12px)"],[30,"transform:translateY(10px)"],[45,"transform:translateY(-7px)"],[60,"transform:translateY(5px)"],[100,"transform:translateY(0)"]]],["perhatian-geleng","Perhatian Menggeleng","perhatian","Berputar sumbu Y seperti menggeleng tidak setuju.","transform:perspective(600px) rotateY(0)","transform:perspective(600px) rotateY(0)",[0,0,1,0,1],0,0,"perhatian",[[0,"transform:perspective(600px) rotateY(0)"],[25,"transform:perspective(600px) rotateY(-18deg) translateX(-6px)"],[50,"transform:perspective(600px) rotateY(14deg) translateX(6px)"],[75,"transform:perspective(600px) rotateY(-8deg)"],[100,"transform:perspective(600px) rotateY(0)"]]],["perhatian-ayun","Perhatian Berayun","perhatian","Berayun seperti bandul dari titik atas.","transform:rotate(0deg);transform-origin:50% 0","transform:rotate(0deg);transform-origin:50% 0",[0,0,1,0,1],0,0,"perhatian",[[0,"transform:rotate(0deg);transform-origin:50% 0"],[20,"transform:rotate(14deg);transform-origin:50% 0"],[40,"transform:rotate(-11deg);transform-origin:50% 0"],[60,"transform:rotate(7deg);transform-origin:50% 0"],[80,"transform:rotate(-4deg);transform-origin:50% 0"],[100,"transform:rotate(0deg);transform-origin:50% 0"]]],["perhatian-tada","Perhatian Tada","perhatian","Membesar sambil bergoyang meriah seperti tada perayaan.","transform:scale(1) rotate(0deg)","transform:scale(1) rotate(0deg)",[0,0,1,0,1],0,0,"perhatian",[[0,"transform:scale(1) rotate(0deg)"],[15,"transform:scale(.92) rotate(-4deg)"],[35,"transform:scale(1.12) rotate(4deg)"],[55,"transform:scale(1.12) rotate(-4deg)"],[75,"transform:scale(1.12) rotate(3deg)"],[100,"transform:scale(1) rotate(0deg)"]]],["perhatian-goyang-miring","Perhatian Bergoyang Miring","perhatian","Bergoyang miring kiri-kanan sambil bergeser (wobble).","transform:translateX(0) rotate(0deg)","transform:translateX(0) rotate(0deg)",[0,0,1,0,1],0,0,"perhatian",[[0,"transform:translateX(0) rotate(0deg)"],[18,"transform:translateX(-22px) rotate(-6deg)"],[36,"transform:translateX(18px) rotate(4deg)"],[54,"transform:translateX(-12px) rotate(-3deg)"],[72,"transform:translateX(7px) rotate(2deg)"],[100,"transform:translateX(0) rotate(0deg)"]]],["perhatian-jeli","Perhatian Jeli","perhatian","Bergetar miring seperti jeli (skew menyusut).","transform:skewX(0deg) skewY(0deg)","transform:skewX(0deg) skewY(0deg)",[0,0,1,0,1],0,0,"perhatian",[[0,"transform:skewX(0deg) skewY(0deg)"],[18,"transform:skewX(-11deg) skewY(-11deg)"],[36,"transform:skewX(7deg) skewY(7deg)"],[54,"transform:skewX(-4deg) skewY(-4deg)"],[72,"transform:skewX(2deg) skewY(2deg)"],[100,"transform:skewX(0deg) skewY(0deg)"]]],["perhatian-jantung","Perhatian Detak Jantung","perhatian","Dua denyut membesar seperti detak jantung.","transform:scale(1)","transform:scale(1)",[0,0,1,0,1],0,0,"perhatian",[[0,"transform:scale(1)"],[14,"transform:scale(1.22)"],[28,"transform:scale(1)"],[42,"transform:scale(1.22)"],[70,"transform:scale(1)"],[100,"transform:scale(1)"]]],["masuk-mantul","Masuk Memantul","masuk-keluar","Masuk membesar memantul melewati ukuran akhir lalu tenang.","opacity:0;transform:scale(.3)","opacity:1;transform:scale(1)",[0,0,0.3,0,0],0,0,"masuk-keluar",[[0,"opacity:0;transform:scale(.3)"],[55,"opacity:1;transform:scale(1.12)"],[75,"transform:scale(.94)"],[90,"transform:scale(1.04)"],[100,"opacity:1;transform:scale(1)"]]],["keluar-mantul","Keluar Memantul","masuk-keluar","Keluar menyusut memantul lalu hilang.","opacity:1;transform:scale(1)","opacity:0;transform:scale(.3)",[0,0,1,0,1],0,0,"masuk-keluar",[[0,"opacity:1;transform:scale(1)"],[25,"transform:scale(.9)"],[55,"opacity:1;transform:scale(1.08)"],[100,"opacity:0;transform:scale(.3)"]]],["masuk-dari-atas","Masuk dari Atas","masuk-keluar","Meluncur masuk dari atas sambil memudar.","opacity:0;transform:translateY(-90px)","opacity:1;transform:translateY(0)",[0,-90,1,0,0],0,0,"masuk-keluar",null],["masuk-dari-bawah-besar","Masuk dari Bawah Jauh","masuk-keluar","Meluncur masuk dari bawah jauh (fadeInUpBig).","opacity:0;transform:translateY(320px)","opacity:1;transform:translateY(0)",[0,320,1,0,0],0,0,"masuk-keluar",null],["keluar-ke-bawah","Keluar ke Bawah","masuk-keluar","Meluncur keluar ke bawah sambil memudar.","opacity:1;transform:translateY(0)","opacity:0;transform:translateY(90px)",[0,0,1,0,1],0,0,"masuk-keluar",null],["masuk-zoom","Masuk Zoom","masuk-keluar","Membesar dari titik tengah sambil memudar.","opacity:0;transform:scale(.25)","opacity:1;transform:scale(1)",[0,0,0.25,0,0],0,0,"masuk-keluar",null],["keluar-zoom","Keluar Zoom","masuk-keluar","Menyusut ke titik tengah sambil memudar.","opacity:1;transform:scale(1)","opacity:0;transform:scale(.25)",[0,0,1,0,1],0,0,"masuk-keluar",null],["masuk-flip-x","Masuk Flip Sumbu X","masuk-keluar","Berputar sumbu X masuk seperti membuka papan.","opacity:0;transform:perspective(700px) rotateX(80deg)","opacity:1;transform:perspective(700px) rotateX(0)",[0,0,1,0,0],0,0,"masuk-keluar",null],["masuk-flip-y","Masuk Flip Sumbu Y","masuk-keluar","Berputar sumbu Y masuk seperti membalik kartu.","opacity:0;transform:perspective(700px) rotateY(80deg)","opacity:1;transform:perspective(700px) rotateY(0)",[0,0,1,0,0],0,0,"masuk-keluar",null],["masuk-cahaya","Masuk Kilat Cahaya","masuk-keluar","Masuk cepat miring seperti kilat (lightspeed).","opacity:0;transform:translateX(180px) skewX(-28deg)","opacity:1;transform:translateX(0) skewX(0deg)",[180,0,1,0,0],0,0,"masuk-keluar",[[0,"opacity:0;transform:translateX(180px) skewX(-28deg)"],[60,"opacity:1;transform:translateX(-18px) skewX(10deg)"],[80,"transform:translateX(6px) skewX(-4deg)"],[100,"opacity:1;transform:translateX(0) skewX(0deg)"]]],["keluar-cahaya","Keluar Kilat Cahaya","masuk-keluar","Keluar cepat miring seperti kilat ke kanan.","opacity:1;transform:translateX(0) skewX(0deg)","opacity:0;transform:translateX(180px) skewX(-28deg)",[0,0,1,0,1],0,0,"masuk-keluar",null],["masuk-engsel","Masuk Engsel Pintu","masuk-keluar","Berayun masuk dari engsel kiri atas lalu jatuh tenang.","opacity:0;transform:rotate(-70deg);transform-origin:0 0","opacity:1;transform:rotate(0deg);transform-origin:0 0",[0,0,1,-70,0],0,0,"masuk-keluar",[[0,"opacity:0;transform:rotate(-70deg);transform-origin:0 0"],[45,"opacity:1;transform:rotate(18deg);transform-origin:0 0"],[65,"transform:rotate(-10deg);transform-origin:0 0"],[85,"transform:rotate(4deg);transform-origin:0 0"],[100,"opacity:1;transform:rotate(0deg);transform-origin:0 0"]]],["masuk-kotak-kejutan","Masuk Kotak Kejutan","masuk-keluar","Melompat keluar seperti mainan kotak kejutan (jack in the box).","opacity:0;transform:scale(.1) rotate(28deg)","opacity:1;transform:scale(1) rotate(0deg)",[0,60,0.1,28,0],0,0,"masuk-keluar",[[0,"opacity:0;transform:scale(.1) rotate(28deg) translateY(60px)"],[50,"opacity:1;transform:scale(1.08) rotate(-8deg) translateY(-14px)"],[75,"transform:scale(.97) rotate(3deg)"],[100,"opacity:1;transform:scale(1) rotate(0deg)"]]],["masuk-menggelinding","Masuk Menggelinding","masuk-keluar","Menggelinding masuk dari kiri sambil berputar.","opacity:0;transform:translateX(-240px) rotate(-220deg)","opacity:1;transform:translateX(0) rotate(0deg)",[-240,0,1,-220,0],0,0,"masuk-keluar",null],["keluar-menggelinding","Keluar Menggelinding","masuk-keluar","Menggelinding keluar ke kanan sambil berputar.","opacity:1;transform:translateX(0) rotate(0deg)","opacity:0;transform:translateX(240px) rotate(220deg)",[0,0,1,0,1],0,0,"masuk-keluar",null],["masuk-putar-zoom","Masuk Putar Zoom","masuk-keluar","Berputar sambil membesar dari kecil (rotateIn zoom).","opacity:0;transform:rotate(-160deg) scale(.3)","opacity:1;transform:rotate(0deg) scale(1)",[0,0,0.3,-160,0],0,0,"masuk-keluar",null],["gambar-kenburns","Gambar Ken Burns","gambar","Gambar perlahan zoom+geser seperti dokumenter (Ken Burns).","transform:scale(1) translate(0,0)","transform:scale(1.18) translate(-2%,2%)",[0,0,1,0,1],0,1,"kenburns",null],["gambar-sorot","Gambar Sorot Hover","gambar","Gambar membesar halus saat diarahkan/disentuh, keterangan naik.","transform:scale(1);filter:brightness(.92)","transform:scale(1.07);filter:brightness(1.05)",[0,0,1,0,1],0,0,"hover",null],["gambar-tirai","Gambar Tirai Terungkap","gambar","Gambar terungkap tirai clip-path melingkar dari tengah.","clip-path:circle(0% at 50% 50%);opacity:.5","clip-path:circle(75% at 50% 50%);opacity:1",[0,0,0.7,0,0.5],0,0,"gambar-tirai",null],["gambar-buram-tajam","Gambar Buram ke Tajam","gambar","Gambar masuk dari buram+gelap menjadi tajam (blur-up).","filter:blur(18px) brightness(.7);transform:scale(1.05)","filter:blur(0) brightness(1);transform:scale(1)",[0,0,1.05,0,1],0,0,"gambar-buram",null],["gambar-duotone","Gambar Duotone Hidup","gambar","Warna gambar berdenyut duotone cyan-violet perlahan.","filter:grayscale(1) contrast(1.1) hue-rotate(0deg)","filter:grayscale(.2) contrast(1.05) hue-rotate(24deg)",[0,0,1,0,1],0,1,"bolak-balik",null],["gambar-parallax-dalam","Gambar Parallax Dalam","gambar","Isi gambar bergeser lebih lambat di dalam bingkainya saat gulir.","transform:translateY(-28px) scale(1.12)","transform:translateY(28px) scale(1.12)",[0,-28,1.12,0,1],1,0,"parallax",null],["teks-glitch","Teks Glitch","teks","Teks bergetar glitch RGB sesaat lalu stabil.","transform:translate(0,0);text-shadow:none","transform:translate(0,0);text-shadow:none",[0,0,1,0,1],0,1,"teks-glitch",[[0,"transform:translate(0,0);text-shadow:none"],[8,"transform:translate(-3px,1px);text-shadow:3px 0 #F43F5E,-3px 0 #22D3EE"],[16,"transform:translate(3px,-1px);text-shadow:-3px 0 #F43F5E,3px 0 #22D3EE"],[24,"transform:translate(0,0);text-shadow:none"],[100,"transform:translate(0,0);text-shadow:none"]]],["teks-neon","Teks Neon Berkedip","teks","Teks neon cyan berpendar dan berkedip halus.","text-shadow:0 0 6px currentColor;opacity:.85","text-shadow:0 0 22px currentColor,0 0 44px currentColor;opacity:1",[0,0,1,0,0.85],0,1,"teks-neon",null],["teks-cermin","Teks Cermin","teks","Teks dengan pantulan cermin memudar di bawahnya.","opacity:.4;transform:translateY(10px)","opacity:1;transform:translateY(0)",[0,10,1,0,0.4],0,0,"teks-cermin",null],["teks-3d","Teks Timbul 3D","teks","Teks timbul berlapis bayangan 3D masuk berputar ringan.","opacity:0;transform:perspective(600px) rotateX(42deg) translateY(18px);text-shadow:0 0 0 rgba(0,0,0,0)","opacity:1;transform:perspective(600px) rotateX(0) translateY(0);text-shadow:0 2px 0 #1E3266,0 4px 0 #16264F,0 8px 18px rgba(0,0,0,.5)",[0,18,1,0,0],0,0,"teks-3d",null],["latar-salju","Latar Salju Turun","latar","Butir salju turun melayang di latar gelap (kanvas).","opacity:.6","opacity:1",[0,-30,1,0,0.6],0,1,"cuaca-salju",null],["latar-gelembung","Latar Gelembung Naik","latar","Gelembung naik bergoyang seperti di air (kanvas).","opacity:.6","opacity:1",[0,30,1,0,0.6],0,1,"cuaca-gelembung",null],["latar-kembang-api","Latar Kembang Api","latar","Kembang api meledak berkala; klik untuk meledakkan (kanvas).","opacity:.7","opacity:1",[0,0,1,0,0.7],0,1,"kembang-api",null],["latar-hujan-digital","Latar Hujan Digital","latar","Kolom aksara jatuh seperti hujan digital (kanvas).","opacity:.6","opacity:1",[0,-30,1,0,0.6],0,1,"hujan-digital",null],["loader-garis-putus","Loader Garis Putus Berputar","loader","Cincin garis putus berputar selama memuat.","transform:rotate(0deg)","transform:rotate(360deg)",[0,0,1,0,1],0,1,"loader-garis-putus",null],["loader-gelombang-titik","Loader Gelombang Titik","loader","Barisan titik naik-turun bergelombang selama memuat.","transform:translateY(0)","transform:translateY(-14px)",[0,0,1,0,1],0,1,"loader-gelombang",[[0,"transform:translateY(0)"],[50,"transform:translateY(-14px)"],[100,"transform:translateY(0)"]]],["ikon-silang","Ikon Silang Menggambar","ikon","Lingkaran lalu tanda silang menggambar: momen galat/batal.","stroke-dashoffset:100","stroke-dashoffset:0",[0,0,1,0,1],0,0,"silang",null],["ui-dialog-awal","Dialog Masuk Halus","antarmuka","Dialog <dialog> masuk dari display:none dengan @starting-style + allow-discrete; fallback showModal biasa.","opacity:0;transform:translateY(16px) scale(.96)","opacity:1;transform:none",[0,16,0.96,0,0],0,0,"dialog-awal",null],["ui-akordion-auto","Akordion Tinggi Otomatis","antarmuka","Akordion <details> membuka ke height:auto via interpolate-size; fallback grid-template-rows.","opacity:0;transform:translateY(-8px)","opacity:1;transform:none",[0,-8,1,0,0],0,0,"akordion-auto",null],["ui-tema-lingkaran","Ganti Tema Lingkaran","antarmuka","Ganti tema gelap/terang menyebar lingkaran dari tombol (View Transition clip-path); fallback tukar langsung.","opacity:.6;transform:scale(.92)","opacity:1;transform:scale(1)",[0,0,0.92,0,0.6],0,0,"tema-lingkaran",null],["ui-daftar-otomatis","Daftar Otomatis (FLIP)","antarmuka","Item daftar masuk/keluar/bergeser otomatis saat ditambah-dihapus (ide AutoAnimate, ditulis sendiri).","opacity:0;transform:translateY(14px) scale(.97)","opacity:1;transform:none",[0,14,0.97,0,0],0,0,"daftar-otomatis",null],["ui-coverflow-3d","Coverflow 3D","antarmuka","Korsel coverflow 3D ringan: kartu tengah tegak, tetangga miring rotateY; tombol + panah papan ketik.","opacity:0;transform:perspective(900px) rotateY(38deg) scale(.9)","opacity:1;transform:none",[0,0,0.9,0,0],0,0,"coverflow-3d",null],["ikon-hamburger-silang","Hamburger Jadi Silang","ikon","Ikon menu tiga garis berubah jadi silang (aria-expanded).","transform:rotate(0deg)","transform:rotate(45deg)",[0,0,1,0,1],0,0,"hamburger",null],["ikon-lonceng","Lonceng Berdering","ikon","Lonceng notifikasi berayun dari titik gantung + lencana angka.","transform:rotate(0deg);transform-origin:50% 0","transform:rotate(0deg);transform-origin:50% 0",[0,0,1,0,1],0,0,"lonceng",[[0,"transform:rotate(0deg)"],[15,"transform:rotate(16deg)"],[35,"transform:rotate(-13deg)"],[55,"transform:rotate(9deg)"],[75,"transform:rotate(-5deg)"],[100,"transform:rotate(0deg)"]]],["teks-variabel","Teks Font Variabel","teks","Ketebalan font variabel beranimasi via @property --wght (font-variation-settings); fallback font-weight.","opacity:.5;transform:translateY(8px)","opacity:1;transform:none",[0,8,1,0,0.5],0,1,"teks-variabel",null],["latar-bingkai-sinar","Bingkai Sinar Berputar","latar","Sinar conic-gradient mengelilingi bingkai kartu via @property --sudut (border beam).","opacity:.7","opacity:1",[0,0,1,0,0.7],0,1,"bingkai-sinar",null],["latar-sorot-kursor","Sorot Mengikuti Kursor","latar","Cahaya sorot radial mengikuti penunjuk di kartu (CSS var --mx/--my); sentuh & papan ketik tetap terbaca.","opacity:.6","opacity:1",[0,0,1,0,0.6],0,0,"sorot-kursor",null],["gambar-banding-geser","Banding Gambar Geser","gambar","Geser pembanding sebelum/sesudah (input range, bisa papan ketik).","opacity:.5;transform:scale(.98)","opacity:1;transform:scale(1)",[0,0,0.98,0,0.5],0,0,"banding-geser",null],["gambar-kubus-3d","Kubus 3D Berputar","gambar","Kubus CSS 3D preserve-3d enam muka berputar; jeda saat reduced-motion.","transform:perspective(900px) rotateX(-14deg) rotateY(0deg)","transform:perspective(900px) rotateX(-14deg) rotateY(360deg)",[0,0,1,0,1],0,1,"kubus-3d",null],["gestur-ketuk-dua","Ketuk Dua Kali Suka","gestur","Ketuk dua kali memunculkan hati membesar (double-tap like) + tombol Suka sebagai alternatif.","opacity:0;transform:scale(.4)","opacity:1;transform:scale(1)",[0,0,0.4,0,0],0,0,"ketuk-dua",null],["fisika-bandul","Bandul Berayun","fisika","Bandul berayun dari titik gantung; durasi = periode ayunan, redaman visual mengecil.","transform:rotate(-26deg);transform-origin:50% 0","transform:rotate(26deg);transform-origin:50% 0",[0,0,1,-26,1],0,1,"bandul",[[0,"transform:rotate(-26deg)"],[25,"transform:rotate(0deg)"],[50,"transform:rotate(26deg)"],[75,"transform:rotate(0deg)"],[100,"transform:rotate(-26deg)"]]],["loader-material","Loader Material 3","loader","Spinner Material 3: busur memanjang-memendek sambil berputar (indeterminate).","transform:rotate(0deg)","transform:rotate(360deg)",[0,0,1,0,1],0,1,"loader-material",null],["akses-fokus-cincin","Cincin Fokus Terlihat","aksesibilitas","Cincin fokus :focus-visible membesar halus agar navigasi papan ketik jelas terlihat.","outline-offset:0;opacity:.6","outline-offset:4px;opacity:1",[0,0,1,0,0.6],0,0,"fokus-cincin",null],["akses-gerak-aman","Gerak Aman (Memudar Saja)","aksesibilitas","Varian aman vestibular: hanya memudar, tanpa geser/zoom/parallax (reduced-motion).","opacity:0","opacity:1",[0,0,1,0,0],0,0,"gerak-aman",null],["akses-jeda-gerak","Gerak dengan Tombol Jeda","aksesibilitas","Gerak otomatis >5 detik dengan tombol Jeda/Putar terlihat (WCAG 2.2.2).","transform:translateX(0)","transform:translateX(-50%)",[-200,0,1,0,1],0,1,"jeda-gerak",null],["ikon-matahari-bulan","Ikon Matahari-Bulan","ikon","Ikon berputar berganti matahari dan bulan (mode gelap/terang).","transform:rotate(0deg) scale(1);opacity:1","transform:rotate(180deg) scale(1.08);opacity:1",[0,0,1,0,1],0,0,"matahari-bulan",null],["logo-gambar-garis","Logo Draw-on","logo","Garis logo tergambar sendiri, nama menyusul per huruf. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,0,1,0,1],0,0,"logo-gambar-garis",null],["logo-susun","Logo Build-up","logo","Potongan logo terbang menyusun jadi utuh. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,40,0.6,-14,0],0,0,"logo-susun",null],["logo-morph","Logo Morph","logo","Bentuk lain berubah wujud jadi logo. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,0,0.7,-24,0.4],0,0,"logo-morph",null],["logo-partikel","Logo Partikel","logo","Butir cahaya berkumpul membentuk logo. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,0,0.4,0,0],0,0,"logo-partikel",null],["logo-sapu-cahaya","Logo Sapu Cahaya","logo","Kilau menyapu, logo terungkap terang. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,0,1,0,0.15],0,0,"logo-sapu-cahaya",null],["logo-mask-wipe","Logo Mask Wipe","logo","Tirai membuka logo dari kiri. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[-60,0,1,0,0.4],0,0,"logo-mask-wipe",null],["logo-zoom-tembus","Logo Zoom-through","logo","Kamera menembus lalu logo utuh tampil. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,0,4.5,0,0],0,0,"logo-zoom-tembus",null],["logo-glitch","Logo Glitch","logo","Logo muncul dengan gangguan digital. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[-8,3,1,0,0],0,0,"logo-glitch",null],["logo-orbit","Logo Orbit","logo","Titik mengelilingi logo lalu berhenti. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,0,0.5,0,0],0,0,"logo-orbit",null],["logo-putar-kunci","Logo Putar Kunci","logo","Cincin berputar sampai terkunci. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,0,0.7,-270,0.3],0,0,"logo-putar-kunci",null],["logo-pantul-pegas","Logo Pantul Pegas","logo","Logo jatuh memantul berpegas lalu diam. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,-130,0.8,0,0],0,0,"logo-pantul-pegas",null],["logo-flip-3d","Logo Flip 3D","logo","Logo berputar tiga dimensi menghadap penonton. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,0,1,0,0],0,0,"logo-flip-3d",null],["logo-huruf-berurutan","Logo Huruf Berurutan","logo","Nama muncul huruf demi huruf. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,20,0.7,0,0],0,0,"logo-huruf-berurutan",null],["logo-ketik","Logo Ketik","logo","Nama terketik dengan kursor berkedip. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,0,1,0,0],0,0,"logo-ketik",null],["logo-tanda-tangan","Logo Tanda Tangan","logo","Logo tertulis seperti coretan tangan. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,0,1,-4,0.2],0,0,"logo-tanda-tangan",null],["logo-neon","Logo Neon","logo","Logo menyala berkedip seperti neon. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,0,1,0,0.08],0,0,"logo-neon",null],["logo-api-energi","Logo Api Energi","logo","Logo menyala energi lalu stabil. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,20,0.65,0,0],0,0,"logo-api-energi",null],["logo-air-tinta","Logo Air Tinta","logo","Logo muncul dari riak air/tinta. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,0,0.55,0,0],0,0,"logo-air-tinta",null],["logo-minimal","Logo Minimal","logo","Logo memudar masuk pelan dan elegan. Splash ketuk-untuk-lewati, nama+slogan ikut beranimasi.","opacity:0","opacity:1",[0,12,1,0,0],0,0,"logo-minimal",null],["gulir-horizontal","Galeri Gulir Horizontal","gulir","Galeri menyamping scroll-snap, kartu membesar di tengah.","opacity:0","opacity:1",[60,0,0.94,0,0.5],1,0,"gulir-horizontal",null],["gulir-tumpuk-kartu","Kartu Bertumpuk Gulir","gulir","Kartu menumpuk lengket saat digulir (sticky stack).","opacity:0","opacity:1",[0,60,0.96,0,0.6],1,0,"tumpuk-kartu",null],["latar-webgl-shader","Latar WebGL Shader","latar","Shader fragmen WebGL buatan sendiri, fallback gradasi CSS.","opacity:0","opacity:1",[0,0,1,0,0.6],0,0,"webgl-shader",null],["latar-gelombang-suara","Gelombang Suara Kanvas","latar","Bilah gelombang suara kanvas menari (visualizer).","opacity:0","opacity:1",[0,0,1,0,0.7],0,0,"gelombang-suara",null],["fisika-rangka","Karakter Rangka 2D","fisika","Rangka tulang SVG 2D melambai (skeletal sederhana).","opacity:0","opacity:1",[0,0,1,-6,1],0,0,"rangka",null],["gestur-putar-dua-jari","Putar Dua Jari","gestur","Dua jari memutar elemen, alternatif tombol putar.","opacity:0","opacity:1",[0,0,1,-30,1],0,0,"putar-dua-jari",null],["gambar-cubit-zoom","Cubit Zoom Gambar","gambar","Cubit untuk zoom gambar, ketuk dua kali reset.","opacity:0","opacity:1",[0,0,1,0,1],0,0,"cubit-zoom",null],["teks-odometer","Angka Odometer","teks","Digit angka bergulir seperti odometer.","opacity:0","opacity:1",[0,24,1,0,0.4],0,0,"odometer",null],["ui-seret-urut","Seret Urut Daftar","antarmuka","Seret item daftar untuk mengurutkan (FLIP).","opacity:0","opacity:1",[0,18,1,0,0.7],0,0,"seret-urut",null],["loader-kerangka-kartu","Kerangka Kartu Pemuatan","loader","Skeleton kartu lengkap berkilau selama memuat.","opacity:0","opacity:1",[0,0,1,0,0.7],0,0,"kerangka-kartu",null],["perhatian-getar","Getar Panggilan","perhatian","Getar seperti telepon berdering, jeda antar getaran.","opacity:0","opacity:1",[0,0,1,-4,1],0,0,"getar",null],["masuk-tirai-panggung","Tirai Panggung","masuk-keluar","Tirai membuka panggung dari tengah.","opacity:0","opacity:1",[0,0,1,0,1],0,0,"tirai-panggung",null],["akses-kontras-gerak","Gerak Kontras Tinggi","aksesibilitas","Gerak lambat kontras tinggi, aman vestibular.","opacity:0","opacity:1",[0,8,1,0,0],0,0,"kontras-gerak",null]],"kategori":{"gulir":"Animasi Gulir (Scroll)","antarmuka":"Antarmuka (UI)","loader":"Loader / Pemuatan","ikon":"Ikon & Logo SVG","teks":"Teks","latar":"Latar Hidup","gestur":"Gestur Sentuh","fisika":"Fisika & Interaktif","perhatian":"Perhatian (Attention Seekers)","masuk-keluar":"Masuk & Keluar (Entrance/Exit)","gambar":"Gambar / Foto","aksesibilitas":"Aksesibilitas Gerak","logo":"Logo Reveal / Splash"},"easing":{"halus":"cubic-bezier(.22,1,.36,1)","standar":"ease","masuk":"ease-in","keluar":"ease-out","masuk-keluar":"ease-in-out","linear":"linear","memantul":"cubic-bezier(.34,1.56,.64,1)","pegas":"cubic-bezier(.5,1.8,.4,.8)","material-standar":"cubic-bezier(.4,0,.2,1)","material-lambat":"cubic-bezier(0,0,.2,1)","material-cepat":"cubic-bezier(.4,0,1,1)","material-tegas":"cubic-bezier(.2,0,0,1)","masuk-kuadrat":"cubic-bezier(.11,0,.5,0)","keluar-kuadrat":"cubic-bezier(.5,1,.89,1)","masuk-kubik":"cubic-bezier(.32,0,.67,0)","keluar-kubik":"cubic-bezier(.33,1,.68,1)","masuk-kuartik":"cubic-bezier(.5,0,.75,0)","keluar-kuartik":"cubic-bezier(.25,1,.5,1)","masuk-kuintik":"cubic-bezier(.64,0,.78,0)","keluar-kuintik":"cubic-bezier(.22,1,.36,1)","masuk-sinus":"cubic-bezier(.12,0,.39,0)","keluar-sinus":"cubic-bezier(.61,1,.88,1)","masuk-eksponensial":"cubic-bezier(.7,0,.84,0)","keluar-eksponensial":"cubic-bezier(.16,1,.3,1)","masuk-lingkaran":"cubic-bezier(.55,0,1,.45)","keluar-lingkaran":"cubic-bezier(0,.55,.45,1)","masuk-mundur":"cubic-bezier(.36,0,.66,-.56)","keluar-mundur":"cubic-bezier(.34,1.56,.64,1)","masuk-keluar-mundur":"cubic-bezier(.68,-.6,.32,1.6)","antisipasi":"cubic-bezier(.5,-.4,.3,1.3)","langkah-8":"steps(8, jump-end)","langkah-12":"steps(12, jump-end)","pegas-ayun":"linear(0,.18 8%,.55 18%,.92 30%,1.08 42%,1 55%,.97 65%,1.01 78%,1)","pantul-jatuh":"linear(0,.36 25%,1 50%,.75 62%,1 75%,.94 87%,1)","masuk-keluar-kuadrat":"cubic-bezier(.45,0,.55,1)","masuk-keluar-kubik":"cubic-bezier(.65,0,.35,1)","masuk-keluar-kuartik":"cubic-bezier(.76,0,.24,1)","masuk-keluar-kuintik":"cubic-bezier(.83,0,.17,1)","masuk-keluar-sinus":"cubic-bezier(.37,0,.63,1)","masuk-keluar-eksponensial":"cubic-bezier(.87,0,.13,1)","masuk-keluar-lingkaran":"cubic-bezier(.85,0,.15,1)","material-ditekankan":"cubic-bezier(.2,0,0,1)","ios-standar":"cubic-bezier(.25,.8,.25,1)","karbon-produktif":"cubic-bezier(.2,0,.38,.9)","karbon-ekspresif":"cubic-bezier(.4,.14,.3,1)","langkah-4":"steps(4, jump-end)","langkah-16":"steps(16, jump-end)","langkah-awal-8":"steps(8, jump-start)","elastis-keluar":"linear(0,0.5185 4.2%,1.0975 8.3%,1.3641 12.5%,1.2960 16.7%,1.0807 20.8%,0.9116 25.0%,0.8696 29.2%,0.9240 33.3%,1.0000 37.5%,1.0427 41.7%,1.0411 45.8%,1.0156 50.0%,0.9920 54.2%,0.9835 58.3%,0.9886 62.5%,0.9983 66.7%,1.0047 70.8%,1.0055 75.0%,1.0027 79.2%,0.9995 83.3%,0.9980 87.5%,0.9984 91.7%,0.9996 95.8%,1)","elastis-masuk":"linear(0,0.0004 4.2%,0.0016 8.3%,0.0020 12.5%,0.0005 16.7%,-0.0027 20.8%,-0.0055 25.0%,-0.0047 29.2%,0.0017 33.3%,0.0114 37.5%,0.0165 41.7%,0.0080 45.8%,-0.0156 50.0%,-0.0411 54.2%,-0.0427 58.3%,0.0000 62.5%,0.0760 66.7%,0.1304 70.8%,0.0884 75.0%,-0.0807 79.2%,-0.2960 83.3%,-0.3641 87.5%,-0.0975 91.7%,0.4815 95.8%,1)","elastis-masuk-keluar":"linear(0,0.0008 4.2%,0.0003 8.3%,-0.0028 12.5%,0.0009 16.7%,0.0082 20.8%,-0.0078 25.0%,-0.0213 29.2%,0.0380 33.3%,0.0442 37.5%,-0.1480 41.7%,-0.0487 45.8%,0.5000 50.0%,1.0487 54.2%,1.1480 58.3%,0.9558 62.5%,0.9620 66.7%,1.0213 70.8%,1.0078 75.0%,0.9918 79.2%,0.9991 83.3%,1.0028 87.5%,0.9997 91.7%,0.9992 95.8%,1)","pantul-keluar":"linear(0,0.0131 4.2%,0.0525 8.3%,0.1182 12.5%,0.2101 16.7%,0.3282 20.8%,0.4727 25.0%,0.6433 29.2%,0.8403 33.3%,0.9697 37.5%,0.8754 41.7%,0.8074 45.8%,0.7656 50.0%,0.7501 54.2%,0.7609 58.3%,0.7979 62.5%,0.8611 66.7%,0.9506 70.8%,0.9727 75.0%,0.9428 79.2%,0.9392 83.3%,0.9619 87.5%,0.9952 91.7%,0.9845 95.8%,1)","pantul-masuk":"linear(0,0.0155 4.2%,0.0048 8.3%,0.0381 12.5%,0.0608 16.7%,0.0572 20.8%,0.0273 25.0%,0.0494 29.2%,0.1389 33.3%,0.2021 37.5%,0.2391 41.7%,0.2499 45.8%,0.2344 50.0%,0.1926 54.2%,0.1246 58.3%,0.0303 62.5%,0.1597 66.7%,0.3567 70.8%,0.5273 75.0%,0.6718 79.2%,0.7899 83.3%,0.8818 87.5%,0.9475 91.7%,0.9869 95.8%,1)","pantul-masuk-keluar":"linear(0,0.0024 4.2%,0.0304 8.3%,0.0137 12.5%,0.0694 16.7%,0.1196 20.8%,0.1172 25.0%,0.0623 29.2%,0.0799 33.3%,0.2637 37.5%,0.3950 41.7%,0.4737 45.8%,0.5000 50.0%,0.5263 54.2%,0.6050 58.3%,0.7363 62.5%,0.9201 66.7%,0.9377 70.8%,0.8828 75.0%,0.8804 79.2%,0.9306 83.3%,0.9863 87.5%,0.9696 91.7%,0.9976 95.8%,1)","material3-standar":"cubic-bezier(.2,0,0,1)","material3-standar-lambat":"cubic-bezier(0,0,0,1)","material3-standar-cepat":"cubic-bezier(.3,0,1,1)","material3-ditekankan-lambat":"cubic-bezier(.05,.7,.1,1)","material3-ditekankan-cepat":"cubic-bezier(.3,0,.8,.15)","langkah-awal-4":"steps(4, jump-start)","kustom":"cubic-bezier(.22,1,.36,1)","pegas-fisika":"linear(0,1)"},"bentukLogo":{"lingkaran":"M50 8 a42 42 0 1 1 -0.01 0 Z","perisai":"M50 6 L86 18 V48 C86 72 70 86 50 95 C30 86 14 72 14 48 V18 Z","segitiga":"M50 10 L92 86 H8 Z","persegi":"M14 14 H86 V86 H14 Z","segi-enam":"M50 6 L88 28 V72 L50 94 L12 72 V28 Z","bintang":"M50 6 L61 38 L95 38 L68 58 L78 92 L50 71 L22 92 L32 58 L5 38 L39 38 Z","hati":"M50 88 C20 64 10 46 10 32 C10 18 20 10 32 10 C42 10 48 16 50 22 C52 16 58 10 68 10 C80 10 90 18 90 32 C90 46 80 64 50 88 Z","daun":"M86 14 C50 16 20 34 15 74 C14 82 15 87 14 88 C16 87 22 88 30 86 C68 80 86 50 86 14 Z M22 80 C34 58 52 40 76 26","petir":"M56 4 L18 56 H44 L36 96 L82 40 H54 Z","kunci":"M38 62 a24 24 0 1 1 24-24 L92 8 L92 30 L78 30 L78 44 L64 44 A24 24 0 0 1 38 62 Z M38 50 a7 7 0 1 0 0.01 0 Z","sayap":"M8 78 C26 40 54 18 92 10 C84 44 62 70 30 82 C20 85 12 84 8 78 Z M20 88 C40 84 62 74 78 58","kristal":"M50 6 L84 34 L50 94 L16 34 Z M16 34 H84 M50 6 L36 34 L50 94 L64 34 L50 6"}};
  /* preset: [id, nama, kategori, deskripsi, dari, ke, sifat, gulir, ulang, khusus, bingkai] */
  var PRESET = DATA.preset.map(function (a) {
    return { id: a[0], nama: a[1], kategori: a[2], deskripsi: a[3], dari: a[4], ke: a[5],
      sifat: a[6], gulir: !!a[7], ulang: !!a[8], khusus: a[9], bingkai: a[10] };
  });
  var KATEGORI = DATA.kategori, EASING = DATA.easing, BENTUK_LOGO = DATA.bentukLogo;
  var PETA = {};
  PRESET.forEach(function (p) { PETA[p.id] = p; });

  /* ---------- easing: nilai pada t (0..1) ---------- */
  function bezierY(x1, y1, x2, y2, t) {
    /* selesaikan x(u)=t dengan Newton+bisection, kembalikan y(u) */
    function kurva(a, b, u) {
      var v = 1 - u;
      return 3 * v * v * u * a + 3 * v * u * u * b + u * u * u;
    }
    var lo = 0, hi = 1, u = t;
    for (var i = 0; i < 40; i++) {
      var x = kurva(x1, x2, u);
      if (Math.abs(x - t) < 1e-6) break;
      if (x < t) lo = u; else hi = u;
      u = (lo + hi) / 2;
    }
    return kurva(y1, y2, u);
  }
  var KATA_EASING = { linear: [0, 0, 1, 1], ease: [0.25, 0.1, 0.25, 1],
    "ease-in": [0.42, 0, 1, 1], "ease-out": [0, 0, 0.58, 1],
    "ease-in-out": [0.42, 0, 0.58, 1] };
  function nilaiEasing(css, t) {
    t = Math.min(1, Math.max(0, t));
    css = String(css || "ease").trim();
    if (KATA_EASING[css]) { var k = KATA_EASING[css]; return bezierY(k[0], k[1], k[2], k[3], t); }
    var m = /cubic-bezier\(([^)]+)\)/.exec(css);
    if (m) {
      var n = m[1].split(",").map(parseFloat);
      return bezierY(n[0], n[1], n[2], n[3], t);
    }
    m = /steps\((\d+)(?:\s*,\s*([a-z-]+))?\)/.exec(css);
    if (m) {
      var langkah = +m[1];
      if (m[2] === "jump-start" || m[2] === "start")
        return Math.min(1, (Math.floor(t * langkah) + 1) / langkah);
      return t >= 1 ? 1 : Math.floor(t * langkah) / langkah;
    }
    m = /linear\((.+)\)$/.exec(css);
    if (m) {
      var titik = m[1].split(",").map(function (s, i, arr) {
        var bagian = s.trim().split(/\s+/);
        var persen = bagian[1] ? parseFloat(bagian[1]) / 100
          : (arr.length > 1 ? i / (arr.length - 1) : 0);
        return [persen, parseFloat(bagian[0])];
      });
      if (t <= titik[0][0]) return titik[0][1];
      for (var i = 1; i < titik.length; i++) {
        if (t <= titik[i][0]) {
          var a = titik[i - 1], b = titik[i];
          var f = b[0] === a[0] ? 1 : (t - a[0]) / (b[0] - a[0]);
          return a[1] + (b[1] - a[1]) * f;
        }
      }
      return titik[titik.length - 1][1];
    }
    return t;
  }
  /* ---------- bingkai kunci CSS -> keadaan {dx,dy,skala,putar,opacity} ---------- */
  function parseKeadaan(css) {
    var s = { dx: 0, dy: 0, skala: 1, putar: 0, opacity: 1 }, m;
    css = String(css || "");
    if ((m = /translateX\((-?[\d.]+)px\)/.exec(css))) s.dx = +m[1];
    if ((m = /translateY\((-?[\d.]+)px\)/.exec(css))) s.dy = +m[1];
    if ((m = /translate\((-?[\d.]+)px(?:\s*,\s*(-?[\d.]+)px)?\)/.exec(css))) {
      s.dx = +m[1]; s.dy = +(m[2] || 0);
    }
    if ((m = /scale\((-?[\d.]+)\)/.exec(css))) s.skala = +m[1];
    if ((m = /rotate\((-?[\d.]+)deg\)/.exec(css))) s.putar = +m[1];
    if ((m = /opacity\s*:\s*([\d.]+)/.exec(css))) s.opacity = +m[1];
    return s;
  }
  function campur(a, b, f) {
    var o = {};
    ["dx", "dy", "skala", "putar", "opacity"].forEach(function (k) {
      o[k] = a[k] + (b[k] - a[k]) * f;
    });
    return o;
  }
  /* Keadaan preset pada kemajuan mentah t (sebelum easing diterapkan per segmen). */
  function keadaanPreset(p, t, easingCss) {
    var e = nilaiEasing(easingCss, t);
    if (p.bingkai && p.bingkai.length) {
      var persen = t * 100, bk = p.bingkai;
      if (persen <= bk[0][0]) return parseKeadaan(bk[0][1]);
      for (var i = 1; i < bk.length; i++) {
        if (persen <= bk[i][0]) {
          var f = (persen - bk[i - 1][0]) / Math.max(1e-9, bk[i][0] - bk[i - 1][0]);
          return campur(parseKeadaan(bk[i - 1][1]), parseKeadaan(bk[i][1]),
            nilaiEasing(easingCss, f));
        }
      }
      return parseKeadaan(bk[bk.length - 1][1]);
    }
    var dx = p.sifat[0], dy = p.sifat[1], skala0 = p.sifat[2],
        putar0 = p.sifat[3], op0 = p.sifat[4];
    return {
      dx: dx * (1 - e), dy: dy * (1 - e),
      skala: skala0 + (1 - skala0) * e,
      putar: putar0 * (1 - e),
      opacity: Math.min(1, Math.max(0, op0 + (1 - op0) * e))
    };
  }
  /* ---------- ekspor ---------- */
  function namaKelas(id) { return "apex-" + id.replace(/[^a-z0-9-]/gi, "-"); }
  function eksporCss(p, opsi) {
    opsi = opsi || {};
    var dur = opsi.durasi || 1.6, easing = opsi.easing || EASING.halus,
        ulang = opsi.ulang ? "infinite" : "1 both";
    var baris = ["/* " + p.nama + " (" + p.id + ") — " + p.deskripsi + " */",
      "." + namaKelas(p.id) + " { animation: " + namaKelas(p.id) + "-kf " + dur + "s " +
        easing + " " + ulang + "; }",
      "@keyframes " + namaKelas(p.id) + "-kf {"];
    if (p.bingkai && p.bingkai.length)
      p.bingkai.forEach(function (b) { baris.push("  " + b[0] + "% { " + b[1] + " }"); });
    else {
      baris.push("  from { " + p.dari + " }");
      baris.push("  to { " + p.ke + " }");
    }
    baris.push("}");
    if (p.gulir) baris.push("/* Preset gulir: jalankan saat elemen terlihat " +
      "(IntersectionObserver / animation-timeline: view()). */");
    baris.push("@media (prefers-reduced-motion: reduce) { ." + namaKelas(p.id) +
      " { animation: none; } }");
    return baris.join("\n") + "\n";
  }
  function eksporHtml(p, opsi) {
    opsi = opsi || {};
    var teks = String(opsi.teks || "APEX NEXUS")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;");
    return "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"utf-8\">" +
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">" +
      "<title>" + teks + "</title><style>\n" +
      "body{margin:0;min-height:100vh;display:grid;place-items:center;background:" +
      (opsi.latar || "#050b1e") + ";font-family:system-ui,sans-serif}\n" +
      ".panggung{color:" + (opsi.warna || "#eaf6ff") + ";font-size:3rem;font-weight:800;" +
      "text-align:center;padding:1rem}\n" + eksporCss(p, opsi) +
      "</style></head><body><div class=\"panggung " + namaKelas(p.id) + "\">" + teks +
      "</div></body></html>\n";
  }
  function proyekDari(opsi) {
    return { versi: 2, mesin: "animasi", preset: opsi.preset, teks: opsi.teks,
      slogan: opsi.slogan, bentukLogo: opsi.bentukLogo, durasi: opsi.durasi,
      easing: opsi.easingNama, ulang: !!opsi.ulang, latar: opsi.latar,
      warna: opsi.warna, aksen: opsi.aksen };
  }

  /* ---------- UI ---------- */
  function mount(el, ctx) {
    var raf = null, mulai = 0, jedaPada = null, rekamTimer = null, logoImg = null;
    var partikel = [];
    for (var i = 0; i < 90; i++)
      partikel.push({ x: Math.random(), y: Math.random(), r: 1.5 + Math.random() * 4,
        s: 0.02 + Math.random() * 0.08, fase: Math.random() * 6.28 });
    el.innerHTML =
      '<div style="display:grid;gap:.5rem">' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem">' +
      '<label>Kategori<select id="an2-kat"><option value="">Semua (' + PRESET.length + " preset)</option>" +
      Object.keys(KATEGORI).map(function (k) {
        var n = PRESET.filter(function (p) { return p.kategori === k; }).length;
        return '<option value="' + k + '">' + ctx.esc(KATEGORI[k]) + " (" + n + ")</option>";
      }).join("") + "</select></label>" +
      '<label>Cari preset<input id="an2-cari" placeholder="mis. logo, pantul, loader"></label></div>' +
      '<label>Preset<select id="an2-preset"></select></label>' +
      '<p id="an2-desk" class="muted small" style="margin:0"></p>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem">' +
      '<label>Teks / nama logo<input id="an2-teks" value="APEX NEXUS"></label>' +
      '<label>Slogan<input id="an2-slogan" value="Kantor privat berempat"></label></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem">' +
      '<label>Bentuk logo<select id="an2-bentuk">' +
      Object.keys(BENTUK_LOGO).map(function (k) {
        return '<option value="' + k + '">' + k + "</option>"; }).join("") + "</select></label>" +
      '<label>atau logo gambar<input id="an2-logo" type="file" accept="image/*"></label></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:.5rem">' +
      '<label>Latar<input id="an2-latar" type="color" value="#050b1e"></label>' +
      '<label>Teks<input id="an2-warna" type="color" value="#eaf6ff"></label>' +
      '<label>Aksen<input id="an2-aksen" type="color" value="#22d3ee"></label></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem">' +
      '<label>Durasi (detik)<input id="an2-durasi" type="number" min="0.3" max="12" step="0.1" value="1.8"></label>' +
      '<label>Easing (' + Object.keys(EASING).length + ')<select id="an2-easing">' +
      Object.keys(EASING).map(function (k) {
        return '<option value="' + k + '"' + (k === "halus" ? " selected" : "") + ">" + k + "</option>";
      }).join("") + "</select></label></div>" +
      '<label style="display:flex;gap:.45rem;align-items:center"><input id="an2-ulang" type="checkbox"> Ulang terus</label>' +
      '<canvas id="an2-cv" width="720" height="720" style="width:100%;max-width:420px;border-radius:1rem;display:block;background:#050b1e"></canvas>' +
      '<input id="an2-geser" type="range" min="0" max="1000" value="0" aria-label="Geser kemajuan animasi">' +
      '<div style="display:flex;gap:.45rem;flex-wrap:wrap">' +
      '<button class="btn small" id="an2-putar" type="button">⏸ Berhenti</button>' +
      '<button class="btn small" id="an2-rekam" type="button">Rekam WebM</button>' +
      '<button class="btn ghost small" id="an2-css" type="button">Unduh CSS</button>' +
      '<button class="btn ghost small" id="an2-html" type="button">Unduh HTML</button>' +
      '<button class="btn ghost small" id="an2-json" type="button">Unduh JSON</button></div>' +
      '<label>Nama proyek<input id="an2-nama" value="Animasi APEX"></label>' +
      '<div style="display:flex;gap:.45rem;flex-wrap:wrap">' +
      '<button class="btn ghost small" id="an2-simpan" type="button">Simpan lokal</button>' +
      '<button class="btn ghost small" id="an2-sinkron" type="button">Sinkron</button>' +
      '<button class="btn ghost small" id="an2-arsip" type="button">Simpan Arsip</button>' +
      '<button class="btn ghost small" id="an2-berat" type="button">MP4/GIF (kantor)</button></div>' +
      '<div id="an2-daftar" style="display:grid;gap:.3rem"></div>' +
      '<p data-status class="small"></p></div>';
    var cv = el.querySelector("#an2-cv"), g = cv.getContext("2d");
    var q = function (s) { return el.querySelector(s); };
    function say(m, err) { if (ctx.status) ctx.status(el, m, err); }
    function presetKini() { return PETA[q("#an2-preset").value] || PRESET[0]; }
    function opsiKini() {
      return { preset: presetKini().id, teks: q("#an2-teks").value,
        slogan: q("#an2-slogan").value, bentukLogo: q("#an2-bentuk").value,
        durasi: Math.max(0.3, +q("#an2-durasi").value || 1.8),
        easingNama: q("#an2-easing").value, easing: EASING[q("#an2-easing").value],
        ulang: q("#an2-ulang").checked, latar: q("#an2-latar").value,
        warna: q("#an2-warna").value, aksen: q("#an2-aksen").value };
    }
    function isiPreset() {
      var kat = q("#an2-kat").value, cari = q("#an2-cari").value.toLowerCase();
      var daftar = PRESET.filter(function (p) {
        return (!kat || p.kategori === kat) &&
          (!cari || (p.nama + " " + p.id + " " + p.deskripsi).toLowerCase().indexOf(cari) >= 0);
      });
      var lama = q("#an2-preset").value;
      q("#an2-preset").innerHTML = daftar.map(function (p) {
        return '<option value="' + p.id + '">' + ctx.esc(p.nama) + " — " +
          ctx.esc(KATEGORI[p.kategori] || p.kategori) + "</option>";
      }).join("") || '<option value="">(tidak ada)</option>';
      if (daftar.some(function (p) { return p.id === lama; })) q("#an2-preset").value = lama;
      gantiPreset();
    }
    function gantiPreset() {
      var p = presetKini();
      q("#an2-desk").textContent = p.deskripsi +
        (p.gulir ? " (preset gulir — di pratinjau diputar sebagai masuk)" : "") +
        (p.khusus ? " · efek khusus: " + p.khusus : "");
      q("#an2-ulang").checked = p.ulang;
      mulai = 0;
    }
    q("#an2-kat").addEventListener("change", isiPreset);
    q("#an2-cari").addEventListener("input", isiPreset);
    q("#an2-preset").addEventListener("change", gantiPreset);
    q("#an2-logo").addEventListener("change", function (ev) {
      var f = ev.target.files[0]; if (!f) return;
      var img = new Image();
      img.onload = function () { logoImg = img; say("Logo gambar dipakai di pratinjau."); };
      img.src = URL.createObjectURL(f);
    });

    function gambarBentukLogo(cx, cy, ukuran, warna, tebal) {
      var jalur = BENTUK_LOGO[q("#an2-bentuk").value];
      if (!jalur || !window.Path2D) return;
      g.save(); g.translate(cx - ukuran / 2, cy - ukuran / 2); g.scale(ukuran / 100, ukuran / 100);
      g.strokeStyle = warna; g.lineWidth = tebal * 100 / ukuran; g.lineJoin = "round";
      g.stroke(new Path2D(jalur)); g.restore();
    }
    function gambarLatar(p, t, o) {
      g.fillStyle = o.latar; g.fillRect(0, 0, 720, 720);
      var grad = g.createRadialGradient(360, 300, 40, 360, 300, 560);
      grad.addColorStop(0, o.aksen + "44"); grad.addColorStop(1, "transparent");
      g.fillStyle = grad; g.fillRect(0, 0, 720, 720);
      if (p.kategori === "latar" || /partikel|bintang|salju|aurora|gelombang|sinar/.test(p.khusus + p.id)) {
        partikel.forEach(function (pt) {
          var y = ((pt.y - t * pt.s) % 1 + 1) % 1;
          g.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(t * 2 + pt.fase));
          g.fillStyle = o.aksen; g.beginPath();
          g.arc(pt.x * 720 + Math.sin(t + pt.fase) * 14, y * 720, pt.r, 0, Math.PI * 2);
          g.fill();
        });
        g.globalAlpha = 1;
      }
      if (/gelombang|ombak|aurora/.test(p.id)) {
        for (var w = 0; w < 3; w++) {
          g.strokeStyle = [o.aksen, "#8b5cf6", "#34ffbe"][w]; g.lineWidth = 6;
          g.globalAlpha = 0.7; g.beginPath();
          for (var x = 0; x <= 720; x += 10) {
            var y2 = 470 + Math.sin(x / 80 + t * 3 + w * 1.3) * (36 + w * 26);
            if (x === 0) g.moveTo(x, y2); else g.lineTo(x, y2);
          }
          g.stroke();
        }
        g.globalAlpha = 1;
      }
    }
    function gambarIsi(p, t, o, keadaan) {
      var e = nilaiEasing(o.easing, t);
      g.save();
      g.translate(360 + keadaan.dx, 330 + keadaan.dy);
      g.rotate(keadaan.putar * Math.PI / 180);
      g.scale(Math.max(0.01, keadaan.skala), Math.max(0.01, keadaan.skala));
      g.globalAlpha = keadaan.opacity;
      var teks = o.teks || "APEX";
      if (p.kategori === "logo" || p.kategori === "ikon") {
        if (logoImg) {
          var s = 240 / Math.max(logoImg.naturalWidth, logoImg.naturalHeight);
          g.drawImage(logoImg, -logoImg.naturalWidth * s / 2, -170,
            logoImg.naturalWidth * s, logoImg.naturalHeight * s);
        } else gambarBentukLogo(0, -60, 230, o.aksen, 7);
        g.fillStyle = o.warna; g.textAlign = "center";
        if (/huruf|ketik|tanda-tangan/.test(p.khusus)) {
          var tampil = Math.max(0, Math.floor(teks.length * Math.min(1, e * 1.15)));
          g.font = "800 58px Inter, system-ui, sans-serif";
          g.fillText(teks.slice(0, tampil) + (/ketik/.test(p.khusus) && tampil < teks.length ? "▌" : ""), 0, 150);
        } else {
          g.font = "800 58px Inter, system-ui, sans-serif";
          g.fillText(teks, 0, 150);
        }
        g.globalAlpha *= 0.85; g.font = "500 32px Inter, system-ui, sans-serif";
        g.fillText(o.slogan || "", 0, 205);
      } else if (p.kategori === "loader") {
        g.fillStyle = o.aksen;
        if (/bar|garis|progres/.test(p.id)) {
          g.globalAlpha *= 0.3; g.fillRect(-220, -16, 440, 32); g.globalAlpha /= 0.3;
          g.fillRect(-220, -16, 440 * ((t * 0.7) % 1), 32);
        } else if (/cincin|putar|orbit|spinner/.test(p.id)) {
          g.strokeStyle = o.aksen; g.lineWidth = 16; g.lineCap = "round";
          g.beginPath(); g.arc(0, 0, 95, t * 5, t * 5 + 4.2); g.stroke();
        } else {
          for (var d = 0; d < 3; d++) {
            var naik = Math.abs(Math.sin(t * 5 - d * 0.7)) * 46;
            g.beginPath(); g.arc(-90 + d * 90, 20 - naik, 26, 0, Math.PI * 2); g.fill();
          }
        }
        g.fillStyle = o.warna; g.font = "600 36px Inter, system-ui, sans-serif";
        g.textAlign = "center"; g.fillText(teks, 0, 190);
      } else if (p.kategori === "teks") {
        g.fillStyle = o.warna; g.textAlign = "center";
        g.font = "800 64px Inter, system-ui, sans-serif";
        if (/huruf|kata|stagger|berurutan/.test(p.khusus + p.id)) {
          var kata = teks.split(""), lebarTotal = g.measureText(teks).width, x0 = -lebarTotal / 2;
          kata.forEach(function (huruf, idx) {
            var f = nilaiEasing(o.easing, Math.min(1, Math.max(0, t * 1.6 - idx * 0.06)));
            g.save(); g.globalAlpha *= f;
            g.translate(x0 + g.measureText(teks.slice(0, idx)).width +
              g.measureText(huruf).width / 2, (1 - f) * 70);
            g.fillText(huruf, 0, 0); g.restore();
          });
        } else if (/ketik/.test(p.khusus + p.id)) {
          var tampil2 = Math.floor(teks.length * Math.min(1, e * 1.1));
          g.fillText(teks.slice(0, tampil2) + "▌", 0, 0);
        } else g.fillText(teks, 0, 0);
        g.globalAlpha *= 0.85; g.font = "500 34px Inter, system-ui, sans-serif";
        g.fillText(o.slogan || "", 0, 80);
      } else if (p.kategori === "gambar") {
        var gr = g.createLinearGradient(-240, -170, 240, 170);
        gr.addColorStop(0, o.aksen); gr.addColorStop(1, "#8b5cf6");
        g.fillStyle = gr;
        g.beginPath();
        if (g.roundRect) g.roundRect(-240, -170, 480, 340, 36); else g.rect(-240, -170, 480, 340);
        g.fill();
        if (logoImg) g.drawImage(logoImg, -240, -170, 480, 340);
        g.fillStyle = o.warna; g.font = "800 52px Inter, system-ui, sans-serif";
        g.textAlign = "center"; g.fillText(teks, 0, 250);
      } else {
        /* antarmuka, gulir, masuk-keluar, perhatian, gestur, fisika, aksesibilitas, latar */
        g.fillStyle = o.aksen + "2e"; g.strokeStyle = o.aksen; g.lineWidth = 4;
        g.beginPath();
        if (g.roundRect) g.roundRect(-250, -150, 500, 300, 40); else g.rect(-250, -150, 500, 300);
        g.fill(); g.stroke();
        gambarBentukLogo(0, -55, 130, o.aksen, 6);
        g.fillStyle = o.warna; g.font = "800 54px Inter, system-ui, sans-serif";
        g.textAlign = "center"; g.fillText(teks, 0, 85);
        g.globalAlpha *= 0.85; g.font = "500 32px Inter, system-ui, sans-serif";
        g.fillText(o.slogan || "", 0, 135);
      }
      g.restore();
    }
    function gambarPada(tMentah, waktu) {
      var p = presetKini(), o = opsiKini();
      gambarLatar(p, waktu, o);
      gambarIsi(p, tMentah, o, keadaanPreset(p, tMentah, o.easing));
      q("#an2-geser").value = Math.round(tMentah * 1000);
    }
    function bingkai(ts) {
      if (!document.body.contains(cv)) { raf = null; return; }
      var o = opsiKini();
      if (!mulai) mulai = ts;
      var lewat = (ts - mulai) / 1000, t = lewat / o.durasi;
      if (t >= 1) {
        if (o.ulang) { mulai = ts; t = 0; }
        else if (lewat > o.durasi + 0.9) { mulai = ts; t = 0; } /* jeda lalu ulangi pratinjau */
        else t = 1;
      }
      gambarPada(t, ts / 1000);
      raf = requestAnimationFrame(bingkai);
    }
    function putar() {
      if (raf) { cancelAnimationFrame(raf); raf = null; jedaPada = true;
        q("#an2-putar").textContent = "▶ Putar"; }
      else { mulai = 0; q("#an2-putar").textContent = "⏸ Berhenti";
        raf = requestAnimationFrame(bingkai); }
    }
    q("#an2-putar").addEventListener("click", putar);
    q("#an2-geser").addEventListener("input", function (ev) {
      if (raf) putar();
      gambarPada(+ev.target.value / 1000, performance.now() / 1000);
    });
    ["#an2-teks", "#an2-slogan", "#an2-bentuk", "#an2-latar", "#an2-warna", "#an2-aksen",
     "#an2-easing", "#an2-durasi"].forEach(function (s) {
      q(s).addEventListener("input", function () { mulai = 0; if (!raf) gambarPada(1, 0); });
    });
    q("#an2-rekam").addEventListener("click", function () {
      if (!cv.captureStream || !window.MediaRecorder) {
        say("Browser ini tidak mendukung rekam kanvas.", true); return;
      }
      var btn = this; if (btn.disabled) return;
      btn.disabled = true;
      if (!raf) putar();
      mulai = 0;
      var potongan = [], rec;
      try {
        rec = new MediaRecorder(cv.captureStream(30),
          MediaRecorder.isTypeSupported("video/webm") ? { mimeType: "video/webm" } : undefined);
      } catch (e) { btn.disabled = false; say("Rekam gagal: " + e.message, true); return; }
      rec.ondataavailable = function (e) { if (e.data.size) potongan.push(e.data); };
      rec.onstop = function () {
        btn.disabled = false;
        ctx.download(new Blob(potongan, { type: rec.mimeType || "video/webm" }),
          "animasi-" + presetKini().id + ".webm");
        say("WebM terunduh.");
      };
      var dur = opsiKini().durasi;
      rec.start(); say("Merekam " + dur + " detik…");
      rekamTimer = setTimeout(function () { try { rec.stop(); } catch (e) {} },
        Math.round(dur * 1000) + 250);
    });
    function slug() {
      return (q("#an2-nama").value || "animasi").toLowerCase()
        .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "animasi";
    }
    q("#an2-css").addEventListener("click", function () {
      var o = opsiKini();
      ctx.downloadText(eksporCss(presetKini(), o), "preset-" + presetKini().id + ".css", "text/css");
      say("CSS preset terunduh.");
    });
    q("#an2-html").addEventListener("click", function () {
      ctx.downloadText(eksporHtml(presetKini(), opsiKini()), slug() + ".html", "text/html");
      say("HTML mandiri terunduh.");
    });
    q("#an2-json").addEventListener("click", function () {
      var o = opsiKini(), p = presetKini();
      ctx.downloadText(JSON.stringify({ proyek: proyekDari(o), preset: p,
        easingCss: o.easing }, null, 2), slug() + ".json", "application/json");
    });
    function terapkanProyek(pr) {
      if (!pr || !PETA[pr.preset]) throw new Error("Bukan proyek Animasi.");
      q("#an2-kat").value = ""; q("#an2-cari").value = ""; isiPreset();
      q("#an2-preset").value = pr.preset;
      q("#an2-teks").value = pr.teks || ""; q("#an2-slogan").value = pr.slogan || "";
      if (BENTUK_LOGO[pr.bentukLogo]) q("#an2-bentuk").value = pr.bentukLogo;
      q("#an2-durasi").value = pr.durasi || 1.8;
      if (EASING[pr.easing]) q("#an2-easing").value = pr.easing;
      q("#an2-ulang").checked = !!pr.ulang;
      if (pr.latar) q("#an2-latar").value = pr.latar;
      if (pr.warna) q("#an2-warna").value = pr.warna;
      if (pr.aksen) q("#an2-aksen").value = pr.aksen;
      gantiPreset(); mulai = 0;
    }
    function tampilDaftar() {
      var box = q("#an2-daftar");
      Promise.all([ctx.store("animasi").keys().catch(function () { return []; }),
                   ctx.sinkron("animasi").daftar().catch(function () { return null; })])
      .then(function (hasil) {
        var lokal = hasil[0].filter(function (k) { return k.indexOf("proyek:") === 0; });
        var html = "";
        if (lokal.length) html += '<p class="muted small" style="margin:0">Tersimpan lokal:</p>' +
          lokal.map(function (k) {
            return '<span style="display:flex;gap:.4rem"><button type="button" class="btn ghost small" data-buka="' +
              ctx.esc(k) + '" style="flex:1;text-align:left">' + ctx.esc(k.slice(7)) +
              '</button><button type="button" class="btn ghost small" data-hapus="' + ctx.esc(k) + '">Hapus</button></span>';
          }).join("");
        if (hasil[1] && hasil[1].length) html += '<p class="muted small" style="margin:0">Di server (sinkron):</p>' +
          hasil[1].map(function (r) {
            return '<button type="button" class="btn ghost small" data-ambil="' + ctx.esc(r.id) +
              '" style="text-align:left">' + ctx.esc(r.nama || r.id) + "</button>";
          }).join("");
        box.innerHTML = html;
        box.querySelectorAll("[data-buka]").forEach(function (b) {
          b.addEventListener("click", function () {
            ctx.store("animasi").get(b.dataset.buka).then(function (pr) {
              try { terapkanProyek(pr); say("Proyek lokal dibuka."); }
              catch (e) { say(e.message, true); }
            });
          });
        });
        box.querySelectorAll("[data-hapus]").forEach(function (b) {
          b.addEventListener("click", function () {
            ctx.store("animasi").del(b.dataset.hapus).then(tampilDaftar);
          });
        });
        box.querySelectorAll("[data-ambil]").forEach(function (b) {
          b.addEventListener("click", function () {
            ctx.sinkron("animasi").ambil(b.dataset.ambil).then(function (r) {
              terapkanProyek(r && (r.data || r)); say("Proyek server dibuka.");
            }).catch(function (e) { say("Gagal ambil: " + e.message, true); });
          });
        });
      });
    }
    q("#an2-simpan").addEventListener("click", function () {
      ctx.store("animasi").set("proyek:" + q("#an2-nama").value, proyekDari(opsiKini()))
        .then(function () { say("Tersimpan lokal (offline aman)."); tampilDaftar(); })
        .catch(function (e) { say("Gagal simpan lokal: " + e.message, true); });
    });
    q("#an2-sinkron").addEventListener("click", function () {
      ctx.sinkron("animasi").kirim(q("#an2-nama").value, proyekDari(opsiKini()))
        .then(function () { say("Tersinkron ke server."); tampilDaftar(); })
        .catch(function (e) { say("Sinkron gagal (mungkin offline): " + e.message, true); });
    });
    q("#an2-arsip").addEventListener("click", function () {
      var o = opsiKini(), p = presetKini();
      ctx.simpanArsip("Animasi — " + q("#an2-nama").value,
        "Preset " + p.nama + " (" + p.id + ", " + (KATEGORI[p.kategori] || p.kategori) +
        "), teks \"" + o.teks + "\", durasi " + o.durasi + " detik, easing " + o.easingNama +
        ".\nCSS:\n" + eksporCss(p, o))
        .then(function () { say("Tersimpan ke Arsip."); })
        .catch(function (e) { say("Gagal Arsip: " + e.message, true); });
    });
    q("#an2-berat").addEventListener("click", function () {
      var o = opsiKini();
      ctx.kirimKerja("ffmpeg", "Render Animasi MP4/GIF: " + q("#an2-nama").value,
        { mesin: "animasi", proyek: proyekDari(o), preset: presetKini(),
          minta: "render MP4/GIF resolusi penuh dengan ffmpeg di komputer kantor" })
        .then(function () { say("Tugas render MP4/GIF terkirim ke antrean kantor."); })
        .catch(function (e) { say("Gagal kirim tugas: " + e.message, true); });
    });
    isiPreset(); tampilDaftar();
    raf = requestAnimationFrame(bingkai);
    return function () {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
      if (rekamTimer) clearTimeout(rekamTimer);
    };
  }

  window.ApexMesin2 = window.ApexMesin2 || {};
  window.ApexMesin2.animasi = {
    nama: "Animasi", ikon: "🎞️", persen: 58, mount: mount,
    _uji: { PRESET: PRESET, KATEGORI: KATEGORI, EASING: EASING,
      BENTUK_LOGO: BENTUK_LOGO, nilaiEasing: nilaiEasing,
      keadaanPreset: keadaanPreset, parseKeadaan: parseKeadaan,
      eksporCss: eksporCss, eksporHtml: eksporHtml, proyekDari: proyekDari }
  };
})();
