# APEX NEXUS — PWA resmi

Website resmi APEX NEXUS, kantor privat berempat (BRO, SYLUS, NOMU, MORGAN, MAESTRO).
PWA dulu, nanti dibungkus jadi aplikasi. Data di Supabase Privat project
(ref `onxwhplwgjzjfqgrqnaj`, pemilik ajrikamal1@gmail.com), tabel `apex_*`.

## Isi folder
- `index.html` — aplikasi satu file (login privat, Ruang Chat full layar, Papan Tugas, Gudang Arsip, Dashboard)
- `manifest.webmanifest` — identitas PWA, display standalone, tema navy `#050B1E`
- `sw.js` — service worker, cache shell saja; data Supabase tidak di-cache
- `icon.svg`, `icon-192.png`, `icon-512.png` — ikon meja bundar berempat

## Deploy ke GitHub Pages (gratis)
1. Buat repo GitHub baru, misalnya `apex-nexus` (boleh publik — kode web saja, data tetap privat di Supabase).
2. Upload semua file di folder ini ke root repo, branch `main`.
3. Di repo: Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save.
4. Tunggu sebentar, alamatnya jadi `https://<username>.github.io/apex-nexus/`.
5. Buka alamat itu di HP, login dengan email kepala, lalu Install / Tambahkan ke layar utama.

## Login privat berempat
- Web memakai **publishable key** Supabase bawaan untuk akses anon yang dibatasi RLS.
  Jangan pernah memakai kunci rahasia (secret/service key) atau token pribadi di web ini.
- Daftar/masuk dengan email kepala yang sudah terdaftar di daftar akses:
  Head master (BRO) ajrikamal987@gmail.com, SYLUS kamalajri0@gmail.com,
  NOMU ajrikamal038@gmail.com, MORGAN ajrikamal1@gmail.com,
  MAESTRO ajrikamal971@gmail.com.
- Login pertama tiap kepala mungkin perlu klik konfirmasi di inbox email itu.
- Di sisi Supabase, RLS hanya mengizinkan email di atas membaca/menulis papan.
  Email lain ditolak, tanpa login tidak bisa apa-apa, tidak ada hak hapus.

## Desain v2 Opsi A (vanilla)
- Token visual: navy `#050B1E`, cyan `#22D3EE` sebagai aksen utama, violet
  `#8B5CF6` hemat sebagai aksen sekunder; glass hanya untuk lapisan melayang
  (topbar, sidebar/bottom nav, composer chat, kartu login).
- Beranda bento, bottom nav pill di HP dan sidebar di desktop, target sentuh
  44–48px, fokus ring cyan, dan `prefers-reduced-motion` dihormati.
- Lapisan desain ada di blok `<style id="apex-design-v2">` di `index.html`;
  logika, auth, dan query Supabase tidak diubah oleh lapisan ini.

## Aturan
- Chat santai balas santai sesuai keadaan masing-masing.
- Prinsip kerja dan peran tiap kepala hanya saat BRO menyuruh mengerjakan.
- Balasan hanya dari agen asli, tidak ada simulasi/template.
- Kerja berat jalan di akun kepala masing-masing
  supaya token BRO hemat.

## Foto, VN, dan Berbagi File (2026-12-11)
- Ruang Chat: tombol Foto dan VN (rekam suara). Tab Berbagi File: upload file umum maks 25 MB.
- Media masuk bucket storage privat `apex-media`, hanya email BRO + berempat yang login yang bisa baca/upload.
- Setelah 1 hari, pesan foto/VN dan file bersama dihapus dari database/storage oleh
  `public.apex_media_cleanup()` yang dijadwalkan pg_cron tiap jam.
- Penerima yang sudah membuka/mengunduh media menyimpan salinan lokal di IndexedDB
  perangkatnya, jadi tetap bisa melihat/mendengar/download setelah salinan database terhapus.

## Chat pribadi + balas kutip (2026-12-11)
- Di atas Ruang Chat ada pemilih tujuan: Grup atau satu orang (BRO/SYLUS/NOMU/MORGAN/MAESTRO selain diri sendiri).
- Pesan pribadi (`recipient` terisi) hanya terlihat pengirim dan penerima lewat RLS; pesan grup (`recipient` kosong) terlihat semua yang berhak.
- Tiap pesan ada tombol Balas ala WhatsApp: kutipan tampil di composer dan tersimpan sebagai `reply_to` + `reply_quote`.
- Teks, foto, dan VN mengikuti tujuan aktif.
- Pesan sendiri bisa ditarik kembali: tombol Hapus pada pesan sendiri, konfirmasi, baris terhapus dari database (RLS delete hanya penulisnya), media terkait dibersihkan, tampilan lain ikut hilang saat polling.
- Tugas dari Papan Tugas otomatis diumumkan ke grup sebagai kartu tugas rapi (kind `tugas`: judul, untuk kepala, status, dari, detail).

## Proyek + pembagian tugas berempat (2026-12-11)
- Tab Proyek: BRO (atau kepala) membuat proyek, misalnya pustaka kitab web, lalu mengatur
  tugas tiap kepala SYLUS/NOMU/MORGAN/MAESTRO tersusun rapi per kepala dengan progress selesai/total.
- Tombol bagi tugas berempat otomatis memakai peran tetap: SYLUS pimpin + cek keamanan,
  NOMU repo GitHub/keamanan/desain/coding, MORGAN riset & pengetahuan, MAESTRO berita & konten populer.
  Template bisa diedit sebelum proyek dibuat; tugas bisa diedit/dihapus/diubah statusnya setelahnya,
  dan BRO boleh mengganti peran per proyek (mis. MORGAN desain).
- Pilihan peran cepat: Keamanan, Desain, Coding/Repo, Riset, Konten/Berita, Pengujian,
  Dokumentasi, Lainnya + teks bebas.
- Proyek baru diumumkan ke grup sebagai kartu proyek (kind `proyek`) berisi judul, detail,
  dan pembagian empat kepala. Tugas proyek yang selesai tetap memicu kartu hijau ✅ TUGAS SELESAI
  otomatis, kini menyertakan nama proyek dan peran.
- Data: tabel `apex_projects` (RLS allowlist BRO+berempat, hapus proyek hanya BRO),
  `apex_tasks.project_id` + `apex_tasks.role_label`. Tugas proyek juga tampil di Papan Tugas
  dengan label proyek/peran.

## Planet Siege + PWA (desain v2)
- Layar Injection kini punya arena Planet Siege: planet di tengah adalah aplikasi/web target yang ditempel pengguna, modul-modul mengorbit sebagai stasiun penyerang visual (laser, perisai/HP/energi, HUD, log misi). Ini visualisasi lokal saja — tidak menjalankan uji sungguhan dan tidak mengirim data target ke mana pun; pemeriksaan nyata tetap lewat kartu modul.
- Manifest PWA dirampingkan: ikon data URI base64 192/512 dikeluarkan, manifest kini merujuk `icon.svg` fetchable (purpose any + maskable). File PNG sungguhan `icon-192.png`/`icon-512.png` masih perlu diunggah terpisah untuk launcher/splash Android terbaik, karena konektor GitHub yang dipakai hanya bisa push teks UTF-8.

## Injection dilengkapi (2026-12-14)
- Status mesin SYLUS ditampilkan jujur di layar Injection: Statis/Web/Deteksi Backdoor siap; Runtime/Trafik terhalang perangkat uji; penjaga otomatis berkala dan unduhan APK terautentikasi masih dilengkapi.
- Versi alat disamakan dengan laporan SYLUS (Frida 17.23.3, jadx 1.5.7, apktool 3.0.3, mitmproxy 12.3.1, OWASP ZAP 2.17.1, YARA 4.5.4; MobSF terpasang belum terbukti jalan).
- Formulir modul memvalidasi izin pemilik target dan kecocokan modul-target: Statis/Repackaging/Deteksi Backdoor wajib file APK, Web wajib URL http/https, Runtime/Trafik/Pertahanan masuk status Menunggu BRO menunggu perangkat uji, tugas duplikat dalam satu sesi ditolak.
- Cache shell v60.

## Chatbot APEX penyusun Hasil Akhir (2026-12-14)
- Panel Chatbot APEX di layar Injection: menyusun yang kurang dan langkah-langkah perbaikan dari tugas Injection + hasil mesin yang ditempel, lokal tanpa token agen; bisa disalin dan disimpan ke Gudang Arsip.
- Tombol Bangunkan para kepala menulis pesan resmi ke Ruang Chat APEX NEXUS sehingga sinyal apex_ping membangunkan kepala yang penjaga standby-nya terpasang.
- Cache shell v61.

## Mode otomatis satu tombol (2026-12-14)
- Arena Injection disederhanakan atas permintaan Head master: tanpa energi/perisai/nyawa/skor/combo/gelombang, tanpa Jeda Orbit/Reset/Serang Semua, modul tidak ditekan satu-satu.
- Satu tombol JALANKAN OTOMATIS SAMPAI SELESAI: menempel target, menjalankan 8 modul berurutan, mengirim tugas resmi per modul (Antri/Menunggu BRO sesuai kesiapan mesin, anti-duplikat sesi), membunyikan pesan ke Ruang Chat, lalu Chatbot APEX otomatis menyusun Hasil Akhir.
- Cache shell v62.

## Injection simpel tanpa ubin (2026-12-14)
- Ubin-ubin modul di bawah arena dihapus atas permintaan Head master; semuanya tercakup mode otomatis di atas.
- Masukan disederhanakan: tempel link web ATAU pilih file APK, centang izin, satu tombol. APK diperiksa lokal di HP (scanApkLocal) dan diunggah ke apex-media sebelum modul berjalan; modul Statis/Repackaging/Backdoor masuk Antri bila file ada, modul Web Antri bila link valid, Runtime/Trafik/Pertahanan Menunggu BRO menunggu perangkat uji.
- Cache shell v63.

## Desain kapal + 6 gelombang diterapkan (2026-12-14)
- Delapan modul menjadi kapal luar angkasa SVG berbeda bentuk/warna (jarum Runtime, pemindai Statis, kubus gear Repackaging, radar Trafik, satelit laba-laba Web, benteng Pertahanan, pemburu siluman Backdoor, kapal induk Hasil Akhir), laser berwarna khas tiap kapal.
- Satu tombol Injection menjalankan 6 gelombang serangan bertingkat (Halus sampai Paling Serius), semua kapal menyerang bersamaan, intensitas dan guncangan planet naik per level, hasil bertahan/bobol per gelombang dicatat.
- Pengukur persen keamanan besar bergerak mengikuti gelombang; nilai akhir perkiraan awal dari pemeriksaan yang bisa jalan sekarang (skema link, temuan APK lokal, modul perangkat uji yang belum terbukti) dan diperbarui hasil mesin SYLUS di Hasil Akhir.
- Tugas resmi per modul tetap terkirim sekali (anti-duplikat sesi), pesan bangun ke Ruang Chat, Chatbot APEX menyusun Hasil Akhir otomatis.
- Cache shell v64; registrasi service worker memakai updateViaCache none + reg.update() + reload sekali saat controller berganti supaya versi baru memaksa masuk.

## Mesin Injection diambil alih MAESTRO (2026-12-14)
- Atas perintah Head master, semua mesin Injection pindah dari SYLUS ke MAESTRO: tugas Injection kini assignee MAESTRO.
- Alat terpasang persisten di komputer MAESTRO: jadx 1.5.7, apktool 2.11.1, build-tools 36, androguard, APKiD, apkleaks, Quark, YARA 4.5.4, MobSF 4.7.2 terbukti jalan, gitleaks, trufflehog, semgrep, nuclei, httpx, wapiti, nikto, testssl.sh, mitmproxy 12.3.1, frida 17.31.1, objection. ZAP core 2.17.0 terpasang tetapi add-on wajib belum lengkap.
- Runtime/Trafik/Pertahanan menunggu perangkat uji (VM tanpa /dev/kvm dan flag vmx/svm).
- Batas: yang dianalisis file/kode-nya, bukan data orang; nilai rahasia disamarkan; hanya target berizin.
- Inventaris, skrip pasang ulang, dan health-check di repo markas folder mesin-injection/. Cache shell v66. Bug installBtn2 (elemen tidak ada, memutus skrip) diperbaiki 2026-12-14; penjaga otomatis Mesin Injection MAESTRO aktif (cron 5 menit), OWASP ZAP 2.17.0 kini jalan dengan add-on wajib callhome/network.
