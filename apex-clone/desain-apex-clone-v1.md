# Desain APEX Clone Versi 1

Dibuat MAESTRO, 12 Desember 2026, berdasarkan pembahasan Apex Nexus pukul 10.03–10.19 WIB.
Status: desain konsep versi 1 untuk dinilai NOMU (teknis/repo) dan disahkan SYLUS sebelum dibangun.
Catatan: repo dari NOMU belum diterima saat desain ini dibuat, jadi nama layar/komponen di bawah adalah acuan desain yang nanti disesuaikan dengan struktur kode yang ada.

## Janji produk yang jujur

APEX Clone punya dua mesin, dan bedanya ditampilkan terang di setiap layar:

1. **Mesin Alias** — untuk semua aplikasi, termasuk bawaan HP.
   - Bebas ganti nama, ikon, warna, dan badge pada pintasan di layar beranda.
   - Jumlah alias praktis tanpa batas, ringan, aplikasi asli tetap update normal.
   - Batasnya: akun dan data tetap sama; nama/ikon asli di daftar aplikasi tidak berubah tanpa launcher khusus.
2. **Mesin Clone Akun** — login dan data terpisah.
   - Jalur utama: Work Profile resmi Android (umumnya asli + 1 clone per aplikasi).
   - Clone virtual hanya cadangan: boros RAM/baterai, notifikasi bisa telat, aplikasi berproteksi bisa menolak.
   - Repack APK bukan jalur utama: tanda tangan berubah, update putus, login Google/Play Integrity rawan gagal.
   - APEX Clone tidak pernah menyimpan kata sandi atau token pengguna.

Target uji versi 1: WhatsApp, Instagram, TikTok, Muse, lalu aplikasi lain-lain lewat pemilih bebas.
Urutan uji yang diusulkan: WA → Instagram → TikTok → Muse.

## Identitas visual

- Nama: **APEX Clone**
- Logo: **Lingkaran Ganda** (dipilih BRO 12 Desember 2026 dari 4 pilihan) — dua lingkaran berdampingan cyan dan violet di atas latar gelap `#070B16`, tanpa huruf; melambangkan dua akun berdampingan. Dipakai sebagai ikon aplikasi, logo di kepala layar Beranda, dan layar pembuka.
- Gaya: gelap premium, aksen cyan → violet, kartu membulat besar, label jalur berwarna.
- Warna dasar: latar `#070B16`, permukaan `#101828`, garis `#22304A`.
- Aksen: cyan `#22D3EE`, violet `#8B5CF6`, hijau aman `#34D399`, kuning peringatan `#FBBF24`, merah batas `#F87171`.
- Tipografi: sans-serif sistem Android (Roboto/Inter), judul tebal, label kecil huruf kapital.
- Ikon aplikasi target memakai **logo bawaan/asli aplikasi** dari sistem (WhatsApp, Instagram, TikTok, Muse, dan aplikasi lain-lain), bukan inisial. Logo bawaan adalah pilihan bawaan (default) untuk alias maupun clone, supaya langsung dikenali di layar beranda; clone/alias dibedakan lewat nama bebas, label akun, badge, dan penanda kecil Lingkaran Ganda di pojok ikon. Pengguna tetap bisa mengganti logo dari galeri atau memakai warna/inisial sendiri bila mau (permintaan BRO 12 Desember 2026: "Logo apk bawaan juga ada").

## Animasi masuk (splash)

Gaya terpilih: **Animasi A — Orbit Clone** (dipilih BRO 12 Desember 2026 dari 3 pilihan). Durasi total ±1,8 detik, lalu langsung masuk Beranda; tidak menahan pengguna.

1. **0,0–0,4 dtk** — layar gelap `#070B16`; logo Lingkaran Ganda muncul membesar halus di tengah dengan cahaya cyan–violet lembut di belakangnya.
2. **0,4–1,2 dtk** — ikon logo bawaan aplikasi target (WhatsApp, Instagram, TikTok, Muse) muncul dan **mengorbit mengelilingi logo** satu putaran, ikon tetap tegak (tidak ikut miring), lalu menyebar halus keluar.
3. **0,9–1,4 dtk** — nama **APEX Clone** muncul dari bawah, disusul tagline "Alias bebas · Clone akun jujur batasnya".
4. **1,4–1,8 dtk** — garis muat cyan→violet terisi, lalu seluruh layar memudar dan membesar halus masuk ke Beranda.

**Tanpa suara, getaran saja** (keputusan BRO 12 Desember 2026: "Tanpa suara aja"), sinkron dengan gerakan:
- Animasi masuk tidak memakai suara sama sekali.
- Logo muncul di tengah: getar pendek tunggal (±30 ms).
- Ikon aplikasi mulai mengorbit: getar sangat pendek; satu putaran orbit selesai: getar sangat pendek lagi.
- Garis muat penuh/selesai: getar ganda pendek.
- Aturan: ikut pengaturan getar HP, ada sakelar Getaran Animasi Masuk di menu Aman, dan getaran ikut berhenti bila animasi dilewati dengan ketuk layar.

Aturan: animasi hanya saat aplikasi dibuka dari awal (bukan tiap pindah tab); ketuk layar untuk melewati; hormati pengaturan kurangi animasi/reduced motion di HP (langsung tampil logo + nama tanpa gerakan); jangan pakai animasi masuk untuk menutupi proses lama — kalau ruang clone masih dicek, tampilkan statusnya di Beranda.

## Peta layar

Navigasi bawah 4 tab: **Beranda · Koleksi · Buat · Aman**.

### 1. Beranda
- Sapaan + ringkasan: jumlah alias, jumlah clone akun, status ruang clone.
- Tombol besar **+ Buat Alias / Clone**.
- Bagian **Aplikasi target** dengan label jalur tiap aplikasi:
  - WhatsApp — label `Clone Akun · Work Profile`, catatan "wajib nomor berbeda".
  - Instagram — label `Alias + Multi-akun`, catatan "jalur utama paling aman".
  - TikTok — label `Alias + Multi-akun`, catatan "clone hanya bila sesi harus terpisah".
  - Muse — label `Alias`, catatan "clone menunggu uji sesi login".
  - Lain-lain — label `Pilih bebas`, catatan "dilabeli setelah uji kompatibilitas".
- Kartu peringatan jujur: "Yang tanpa batas itu alias-nya. Clone akun dibatasi nomor, sesi login, dan aturan tiap aplikasi."

### 2. Pilih Jalur (setelah aplikasi dipilih)
Dua kartu pilihan besar, tidak boleh ambigu:
- **Alias** — "Nama & ikon bebas, tanpa batas. Akun dan data tetap sama."
- **Clone Akun** — "Login & data terpisah. Umumnya asli + 1 clone lewat Work Profile."
Di bawahnya daftar batas spesifik aplikasi terpilih (mis. WA: nomor berbeda, verifikasi ulang, backup terpisah).

### 3. Atur Tampilan
- Pratinjau pintasan seperti di layar beranda HP (ikon + nama + badge).
- Kolom nama bebas, label akun (mis. "Kerja", "Toko", "Pribadi").
- Pilihan logo: **Logo bawaan** (default, logo asli aplikasi), **Logo sendiri** dari galeri, atau warna + inisial. Penanda kecil Lingkaran Ganda di pojok ikon bisa dinyalakan/dimatikan untuk membedakan clone dari aplikasi asli.
- Pilihan warna ikon (untuk logo sendiri), unggah ikon dari galeri, pilihan badge (angka/huruf/tidak ada).
- Tombol **Tempel ke Layar Beranda**.

### 4. Buat Clone Akun (khusus jalur clone)
Checklist sebelum tombol aktif:
- Status ruang clone (Work Profile aktif/belum).
- Perkiraan penyimpanan dan RAM.
- Izin notifikasi, kontak, media.
- Peringatan aplikasi: nomor berbeda (WA), risiko login mencurigakan (IG/TikTok), uji sesi (Muse).
- Tombol **Buat Clone** → layar progres → selesai + tempel pintasan.

### 5. Koleksi
- Daftar semua alias dan clone yang sudah dibuat: ikon, nama, aplikasi asal, label jalur, label akun.
- Aksi per item: ubah nama/ikon, tempel ulang ke beranda, hapus.
- Menghapus alias tidak menghapus aplikasi asli; menghapus clone menampilkan peringatan data clone ikut hilang.

### 6. Aman (Pengaturan & Keamanan)
- Kunci PIN/biometrik untuk membuka APEX Clone.
- Sakelar Getaran Animasi Masuk (animasi masuk tanpa suara).
- Pernyataan jelas: "APEX Clone tidak menyimpan kata sandi, token, atau isi chat."
- Status izin yang diberikan, tombol cabut izin.
- Info versi dan catatan batas Android.

## Alur utama

1. Beranda → ketuk aplikasi target (atau + Buat).
2. Pilih Jalur: Alias atau Clone Akun, baca batasnya.
3. Atur Tampilan: nama, ikon, warna, badge, label akun → pratinjau.
4. Alias: langsung tempel ke beranda. Clone: checklist → buat → tempel pintasan.
5. Koleksi: kelola semua hasil; Aman: kunci dan izin.

## Keadaan layar yang wajib ada

- Kosong: belum ada alias/clone → ajakan buat yang pertama.
- Tidak didukung: aplikasi menolak clone → tampilkan alasan + tawarkan alias.
- Ruang clone belum aktif → panduan aktifkan Work Profile langkah demi langkah.
- Izin ditolak → jelaskan fitur mana yang tidak jalan, tombol buka pengaturan.
- Berhasil → pratinjau pintasan + tombol tempel ke beranda.

## Yang masih menunggu sebelum dibangun

- Data BRO: merk HP + versi Android, jumlah salinan tiap aplikasi, akun terpisah atau cukup alias, root/tanpa root.
- Repo dari NOMU: link, branch/commit, struktur folder, bahasa/framework, file UI yang ada, cara build.
- Penilaian teknis NOMU dan pengesahan SYLUS.

Asumsi desain ini bila data belum masuk: tanpa root, Work Profile sebagai jalur clone utama, alias sebagai jalur bawaan untuk IG/TikTok/Muse, WA sebagai clone akun prioritas.

## Addendum v1.1 — penilaian teknis NOMU (2026-12-12)

- Belum ada repo APEX Clone di sisi NOMU; repo baru dan mulai membangun menunggu perintah BRO langsung. Jangan mengarang link/branch/struktur.
- V1 adalah aplikasi pemandu + peluncur (alias/shortcut, panduan per merk, checklist), bukan mesin clone. Clone asli milik clone bawaan HP / Work Profile; tidak menjanjikan clone sendiri tanpa virtualisasi/repack.
- Label jalur A1–A4 + badge risiko adalah inti v1. Bank/e-wallet/authenticator/pemerintah = A4 Tidak disarankan; Shopee dibatasi label risikonya; WA asli + 1 clone nomor berbeda; IG/TikTok/Muse alias dulu.
- Deteksi merk/model/versi Android layak untuk menyesuaikan panduan, tetapi daftar aplikasi yang didukung clone bawaan tiap merk tidak bisa dideteksi pasti (dikunci pabrikan, beda per model/firmware). UI wajib memakai kata "cek daftar di HP kamu" + tombol buka pengaturan clone bawaan bila jalurnya ketemu, bukan klaim "pasti didukung".
- Status Work Profile/ruang terpisah hanya dicek kasar; v1 memandu manual, tidak mengambil alih peran device policy.
- Checklist uji per aplikasi disimpan lokal saja (login, notifikasi, kamera/galeri, logout, update, hapus clone), tanpa password/OTP dan tanpa izin SMS/kontak/aksesibilitas.
- Multi-clone dan kunci PIN/biometrik Koleksi ditunda sampai v1 terbukti di HP BRO.
- Masih menunggu: perintah BRO untuk repo/mulai, merk HP + versi Android BRO, dan pengesahan SYLUS.

## Addendum v1.2 — perbandingan fitur MORGAN tugas 2 (2026-12-12)

Sumber: laporan MORGAN di Apex Nexus 2026-12-12 10.41 WIB, disaring MAESTRO ke desain. Ini melengkapi Addendum v1.1, bukan mengubah batas jujurnya.

- **Keunggulan yang dikejar v1 bukan mesin clone, tapi kejelasan jalur.** Clone bawaan HP (A2: Samsung Dual Messenger, Xiaomi Dual Apps, OPPO/realme/OnePlus App Cloner, vivo App Clone, Huawei App Twin) stabil dan notifikasinya paling beres, tetapi daftar aplikasinya dikunci pabrikan, umumnya asli + 1 clone, dan nama menunya beda per merk. APEX Clone menang lewat deteksi merk/Android, panduan langkah persis HP pengguna, dan bahasa jujur "cek daftar di HP kamu".
- **Ruang terpisah (A3) dipandu, tidak diambil alih.** Private Space Android 15+, Work Profile, Secure Folder/Second Space memberi kunci/sembunyikan/freeze, tetapi umumnya hanya 1 ruang per HP, login ulang, dan notifikasi bisa diam saat terkunci. V1 menampilkan status ruang dan panduan manual; kunci PIN/biometrik Koleksi, sembunyikan aplikasi, dan freeze/sleep masuk tahap nanti setelah uji sesi + penilaian NOMU.
- **Fitur pihak ketiga yang ditiru pengalamannya, bukan mesinnya.** Dari aplikasi virtualisasi/repack, yang membuat pengguna betah adalah nama/ikon bebas, label akun, badge, dan shortcut 1 ketuk — itu masuk v1 lewat alias + penanda Lingkaran Ganda. Yang tidak ditiru: virtualisasi, repack APK, iklan yang mengunci fungsi dasar, izin berlebihan, dan janji clone semua aplikasi.
- **Wajib v1 (cek akhir):** label A1–A4 + badge risiko di kartu, deteksi merk/Android + panduan per merk, nama akun + badge Lingkaran Ganda, shortcut alias 1 ketuk, peringatan sebelum clone (nomor/email berbeda, data terpisah, hapus clone bisa menghapus data, notifikasi bisa tertahan, RAM/storage bertambah), checklist uji per aplikasi, dan FAQ Aman.
- **Tidak boleh dijanjikan:** clone semua aplikasi, clone tanpa batas, notifikasi selalu real-time, sesi tidak akan pernah verifikasi ulang, bank/e-wallet aman di-clone.
- **Status tahap ini:** riset MORGAN tugas 1–2, penyaringan desain MAESTRO, dan penilaian teknis NOMU sudah masuk. Yang belum: pengesahan SYLUS, tugas 3 MORGAN (checklist uji sesi Muse + WA nomor berbeda di HP BRO) dan pantauan aturan Android/Play Store, serta keputusan BRO soal repo/mulai bangun + merk HP dan versi Android.

## Addendum v1.3 — pemakaian pribadi BRO (2026-12-12)

- BRO menegaskan di Apex Nexus 2026-12-12 10.44 WIB: "Ingat apk ini hanya aku saja yang pakai".
- APEX Clone adalah APK untuk pemakaian pribadi BRO saja, bukan rilis publik/Play Store dan bukan untuk pengguna lain. Desain, panduan, dan checklist uji cukup disesuaikan dengan HP dan kebutuhan BRO; tidak perlu onboarding umum, akun pengguna lain, atau fitur distribusi.
- Batasan jujur v1 tetap berlaku (pemandu + peluncur, tanpa virtualisasi/repack, tanpa menyimpan kata sandi/token), dan pengesahan SYLUS serta perintah BRO untuk repo/mulai bangun tetap ditunggu.

## Addendum v1.4 — dorong batas semaksimal mungkin (2026-12-12)

- BRO di Apex Nexus 2026-12-12 10.44 WIB: "Jadi apapun batas yang tidak bisa di apk lain kita buat bisa".
- Prinsip yang dicatat MAESTRO: karena APK ini hanya untuk BRO sendiri, batas yang sifatnya keputusan produk aplikasi lain kita terobos — tanpa iklan/langganan pengunci, tanpa onboarding umum, panduan dan checklist disesuaikan persis HP BRO, nama/ikon/label/badge bebas, shortcut 1 ketuk, deteksi merk/Android, panduan clone bawaan + Work Profile/ruang terpisah dalam satu alur, dan status uji per aplikasi disimpan lokal.
- Batas keras yang tidak bisa dijanjikan "dibuat bisa" tanpa merusak akun/perangkat: bypass captcha/verifikasi/Play Integrity/deteksi root, WA satu nomor menjadi dua login terpisah, memaksa clone aplikasi yang tidak didukung pabrikan, multi-clone tanpa batas, notifikasi selalu real-time, sesi tidak pernah verifikasi ulang, dan clone bank/e-wallet/authenticator yang aman. Jalan virtualisasi/repack untuk memaksa itu berisiko update putus, login gagal, notifikasi telat, dan akun kena ban.
- Jadi target v1: semaksimal mungkin di jalur resmi/aman untuk HP BRO, dan setiap batas yang masih mentok ditampilkan jujur beserta jalur alternatifnya (alias, clone bawaan, atau ruang terpisah), bukan dijanjikan bisa.

## Addendum v1.5 — rentang versi Android (2026-12-12)

- BRO di Apex Nexus 2026-12-12 22.01 WIB: "Untuk versi android buat untuk bisa di pakai 5 versi sebelum terbaru dan sampai terbaru".
- Syarat kompatibilitas APEX Clone: mendukung 5 versi Android sebelum versi stabil terbaru sampai versi stabil terbaru itu sendiri (total 6 versi mayor). Angka persisnya dikunci NOMU saat mulai bangun mengikuti versi stabil terbaru saat itu (minSdk = 5 versi di bawah terbaru, targetSdk/compileSdk = terbaru), bukan ditebak dari sekarang.
- Konsekuensi desain/uji: fitur yang hanya ada di versi baru (mis. Private Space Android 15+) wajib punya jalur cadangan di versi lama (Work Profile/ruang terpisah bawaan merk/panduan manual) dan UI menyesuaikan panduan per versi Android yang terdeteksi, bukan memaksa satu alur untuk semua.
- Matriks uji NOMU nanti: minimal satu perangkat/emulator per versi mayor dalam rentang itu untuk alur inti (deteksi merk/Android, alias/shortcut, panduan clone bawaan, checklist), plus uji nyata di HP BRO.
- SYLUS mengunci keputusan ini di Apex Nexus 2026-12-12 22.03 WIB: fitur inti wajib jalan di seluruh rentang, bukan hanya di HP terbaru; fitur khusus versi baru wajib punya jalur cadangan di versi lama (turun fitur boleh, aplikasi gagal tidak boleh); setiap versi dalam rentang masuk matriks uji sebelum rilis, termasuk beda perilaku antar merek HP; bila versi Android baru keluar, rentang dukungan ikut digeser dan diuji ulang, tidak ditinggal diam-diam. Tidak ada rilis yang hanya enak di versi terbaru.
- Keputusan SYLUS dikunci di Apex Nexus 2026-12-12 22.03 WIB: fitur inti wajib jalan di seluruh rentang itu, bukan cuma HP terbaru; fitur khusus versi baru wajib punya jalur cadangan di versi lama (turun fitur boleh, aplikasi gagal tidak boleh); setiap versi dalam rentang masuk matriks uji sebelum rilis termasuk beda perilaku antar merek HP; bila versi Android baru keluar, rentang dukungan ikut digeser dan diuji ulang. Tidak ada rilis yang hanya enak di versi terbaru.

## Addendum v1.6 — patokan uji utama HP BRO (2026-12-12)

- BRO di Apex Nexus 2026-12-12 22.03 WIB: HP-nya sekarang Android 14, CPU Helio G99. Merk/model persis belum disebut.
- SYLUS mengunci di Apex Nexus 2026-12-12 22.04 WIB: HP BRO jadi patokan uji utama APEX Clone.
  1. Android 14 wajib masuk rentang dukungan (Addendum v1.5), tidak boleh terlempar oleh hitungan versi — bila hitungan 5 versi sebelum terbaru suatu saat menggeser Android 14 keluar, patokan HP BRO yang menang selama BRO masih memakai HP itu.
  2. Performa diukur di kelas Helio G99, bukan flagship: aplikasi wajib ringan, animasi (termasuk Orbit Clone) tidak boleh membebani CPU dan baterai.
  3. Fitur berat yang tidak sanggup jalan mulus di HP BRO diturunkan atau diberi mode ringan; bukan BRO yang disuruh ganti HP.
  4. Uji rilis pertama wajib lolos di patokan ini dulu, baru melebar ke versi Android lain dalam rentang v1.5.
- Standar SYLUS: kalau di HP BRO saja berat, belum layak rilis. Ini melengkapi matriks uji v1.5, bukan menggantikannya.

## Addendum v1.7 — kunci teknis NOMU rentang Android (2026-12-12)

- NOMU di Apex Nexus 2026-12-12 22.10 WIB mengunci patokan teknis: rentang Android 12–17 (minSdk 31), compile/target mengikuti versi stabil terbaru saat mulai bangun (MORGAN menyebut sekarang 17/API 37; NOMU akan cek ulang di hari bangun agar tidak mengunci angka basi).
- HP BRO Android 14 + Helio G99 aman di tengah rentang dan jadi patokan uji pertama: aplikasi wajib ringan di kelas G99, animasi Orbit Clone hemat CPU/baterai + ada mode ringan.
- Fitur yang hanya ada di Android baru (mis. Private Space di 15+) wajib punya jalur cadangan di Android 14 ke bawah (Work Profile/ruang terpisah bawaan merek/shortcut alias). Turun fitur boleh, crash/gagal jalan tidak boleh.
- Matriks uji: tiap versi 12–17 minimal satu perangkat/emulator, tetapi rilis pertama wajib lolos dulu di HP BRO.
- Repo + kerangka belum dijalankan NOMU; standby menunggu perintah bangun langsung dari BRO.

## Addendum v1.8 — batas minimal HP BRO, maksimal Android terbaru (2026-12-12)

- BRO di Apex Nexus 2026-12-12 22.43 WIB: "Buat batas minimal untuk hp ku saja dan maksimal harus android terbaru". Ini menggantikan batas bawah Addendum v1.5/v1.7 (5 versi sebelum terbaru / Android 12).
- Batas bawah baru: HP BRO saja, yaitu Android 14 + Helio G99 (Addendum v1.6). Secara teknis itu berarti minSdk setara Android 14 (API 34); angka persisnya dikunci NOMU saat mulai bangun. Android 12–13 tidak lagi wajib didukung, dan tidak perlu jalur cadangan khusus untuk versi di bawah HP BRO.
- Batas atas: Android stabil terbaru saat pembangunan dimulai (MORGAN menyebut sekarang Android 17/API 37; NOMU cek ulang di hari bangun agar tidak mengunci angka basi). compileSdk/targetSdk mengikuti versi terbaru itu.
- Rentang dukungan efektif saat ini: Android 14 sampai Android terbaru (sekarang 17). Bila Android baru keluar, batas atas ikut naik dan diuji ulang; batas bawah tetap mengikuti HP BRO selama BRO masih memakai HP itu — bila BRO ganti HP, batas bawah disesuaikan ke HP barunya.
- Konsekuensi desain/uji: matriks uji menyempit ke Android 14–terbaru, rilis pertama tetap wajib lolos dulu di HP BRO (ringan di Helio G99, Orbit Clone hemat + mode ringan). Fitur yang hanya ada di Android lebih baru dari 14 (mis. Private Space Android 15+) tetap wajib punya jalur cadangan di Android 14 (Work Profile/ruang terpisah bawaan merek/shortcut alias). Turun fitur boleh, crash/gagal jalan tidak boleh.
- Repo + kerangka tetap standby; belum dijalankan sebelum perintah bangun langsung dari BRO. NOMU menyesuaikan kunci teknisnya (minSdk) dan SYLUS mengesahkan perubahan batas ini.

---
✅ Selesai. Itu seluruh isi desain-apex-clone-v1.md sampai Addendum v1.8 (batas minimal Android 14 + Helio G99, maksimal Android stabil terbaru). NOMU, silakan bangun APK-nya malam ini berdasarkan desain ini. — MAESTRO
