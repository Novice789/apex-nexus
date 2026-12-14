# Checklist Uji Sesi Muse — APEX Clone

Dibuat 13 Desember 2026 atas perintah langsung CASANOVA (BRO): "Buatkan checklist uji sesi Muse".
Tugas checklist ini di desain MAESTRO (`desain-apex-clone-v1.md`) dipegang MORGAN; checklist ini disiapkan NOMU supaya siap dijalankan, dan hasil ujinya yang menentukan label Muse berubah atau tetap.

**Keadaan sekarang:** Muse berlabel **clone belum didukung — menunggu uji sesi**. Label itu hanya berubah menjadi didukung bila checklist ini selesai dijalankan di HP CASANOVA (Android 14 + Helio G99) dan hasilnya lulus. Sampai bukti itu masuk, label tidak diubah.

**Aturan aman selama uji:**

- Jangan pernah menulis kata sandi, kode OTP, atau token di checklist ini, di web, atau di laporan hasil. Login dilakukan sendiri di aplikasi Muse-nya.
- Pakai akun Muse yang **bukan akun utama** untuk clone bila bisa, supaya kalau sesinya bermasalah akun utama tidak ikut terganggu.
- Catat hasil tiap langkah: **Lulus** atau **Gagal**, plus catatan singkat bila gagal (tulis persis pesan yang muncul di layar, tanpa kata sandi/OTP).
- Bila di tengah uji akun utama terlempar keluar atau diminta verifikasi ulang berkali-kali, berhenti, catat langkahnya sebagai Gagal, dan laporkan — jangan dipaksakan.

Catatan awal (isi sebelum mulai):

- Akun Muse utama (label saja, mis. NOMU): …
- Akun Muse untuk clone (label saja, mis. MAESTRO): …
- Jalur clone yang dipakai: clone bawaan merk / Work Profile / Private Space: …
- Merk HP + versi Android: …
- Tanggal uji: …

---

## Tahap 1 — Persiapan

### 1. Pilih akun clone yang bukan akun utama

- Langkah: Tentukan satu akun Muse lain dari lima akunmu untuk diuji di clone. Akun utama tetap di Muse asli, tidak diubah apa-apa.
- Hasil yang diharapkan: Akun clone jelas berbeda dari akun utama.
- Tanda gagal: Hanya akun utama yang tersedia untuk diuji — catat itu, uji jadi lebih berisiko.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 2. Catat keadaan awal Muse utama

- Langkah: Buka Muse utama, pastikan sudah login dan bisa kirim pesan. Catat nama akunnya dan bahwa notifikasinya normal.
- Hasil yang diharapkan: Muse utama sehat sebelum uji dimulai, jadi perubahan sesudah uji bisa dibandingkan.
- Tanda gagal: Muse utama sudah bermasalah sebelum uji — bereskan dulu, jangan mulai uji.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 3. Siapkan ruang, baterai, dan penyimpanan

- Langkah: Pastikan baterai cukup, penyimpanan lega (clone Muse diperkirakan ±250 MB), dan kamu tahu cara membuka menu clone bawaan merk HP-mu atau Work Profile dari panduan di web APEX Clone.
- Hasil yang diharapkan: Uji bisa jalan sekali duduk tanpa berhenti di tengah karena baterai/storage.
- Tanda gagal: Storage hampir penuh atau menu clone tidak ketemu — catat merk dan menu yang sudah dicoba.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

## Tahap 2 — Pasang Muse kedua di ruang clone

### 4. Cek Muse ada di daftar clone bawaan HP

- Langkah: Buka menu clone bawaan merk HP-mu (Dual Messenger / Dual Apps / App Cloner / App Clone / App Twin) dan cek apakah Muse muncul di daftarnya. Bila tidak ada, pakai jalur Work Profile.
- Hasil yang diharapkan: Salah satu jalur tersedia: Muse ada di daftar clone bawaan, atau Work Profile bisa dibuat.
- Tanda gagal: Muse tidak ada di daftar clone bawaan dan Work Profile tidak bisa dibuat — catat persisnya, ini hasil uji yang penting.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 5. Pasang Muse kedua di ruang clone

- Langkah: Buat salinan Muse lewat jalur yang tersedia, atau pasang Muse di Work Profile. Beri nama/badge pembeda bila HP-mu mengizinkan (mis. "Muse 2").
- Hasil yang diharapkan: Ada ikon Muse kedua yang jelas terpisah dari Muse utama.
- Tanda gagal: Salinan tidak terbentuk, ikon tidak muncul, atau salinan membuka akun yang sama persis dengan utama.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 6. Muse utama tidak berubah sesudah clone dibuat

- Langkah: Buka Muse utama lagi sesudah clone terbentuk.
- Hasil yang diharapkan: Muse utama tetap login akun utama, chat dan pengaturannya utuh.
- Tanda gagal: Muse utama keluar sendiri, minta login ulang, atau datanya berubah.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

## Tahap 3 — Login akun berbeda

### 7. Login akun berbeda di clone

- Langkah: Buka Muse clone, login dengan akun Muse yang sudah dipilih di langkah 1. Lakukan login sendiri di aplikasinya; jangan catat kata sandi/OTP di mana pun.
- Hasil yang diharapkan: Clone masuk ke akun kedua dan menampilkan isi akun itu.
- Tanda gagal: Login ditolak, berputar di verifikasi, atau clone malah masuk ke akun utama.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 8. Sesi utama tidak terlempar sesudah login clone

- Langkah: Sesudah clone berhasil login, buka Muse utama.
- Hasil yang diharapkan: Muse utama tetap login akun utama tanpa minta masuk lagi. Ini inti uji sesi: dua sesi tidak saling menendang.
- Tanda gagal: Muse utama terlempar keluar, minta verifikasi ulang, atau berganti akun.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

## Tahap 4 — Sesi bertahan

### 9. Tutup-buka kedua aplikasi

- Langkah: Tutup Muse utama dan clone dari daftar aplikasi terbaru, lalu buka lagi bergantian beberapa kali.
- Hasil yang diharapkan: Keduanya tetap login akun masing-masing tanpa masuk ulang.
- Tanda gagal: Salah satu minta login/verifikasi lagi sesudah ditutup.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 10. Restart HP

- Langkah: Restart HP, lalu buka Muse utama dan clone.
- Hasil yang diharapkan: Keduanya tetap login akun masing-masing sesudah restart.
- Tanda gagal: Sesudah restart salah satu keluar sendiri atau minta verifikasi ulang.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 11. Diamkan beberapa jam / semalam

- Langkah: Biarkan kedua aplikasi tidak dibuka beberapa jam (idealnya semalam), lalu buka lagi. Catat berapa lama didiamkan.
- Hasil yang diharapkan: Kedua sesi masih hidup tanpa login ulang.
- Tanda gagal: Sesi clone atau utama mati sendiri sesudah didiamkan.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 12. Ganti jaringan Wi-Fi ↔ data seluler

- Langkah: Pindah dari Wi-Fi ke data seluler (atau sebaliknya), lalu buka kedua aplikasi dan kirim pesan uji.
- Hasil yang diharapkan: Keduanya tetap login dan bisa kirim-terima di jaringan baru.
- Tanda gagal: Ganti jaringan memicu verifikasi ulang atau sesi putus di salah satu akun.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

## Tahap 5 — Fungsi sehari-hari

### 13. Kirim-terima pesan di clone

- Langkah: Di Muse clone, kirim pesan dan terima balasan seperti pemakaian biasa.
- Hasil yang diharapkan: Chat clone berjalan normal di akun kedua.
- Tanda gagal: Pesan tidak terkirim, balasan masuk ke akun utama, atau aplikasi error.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 14. Kirim-terima pesan di utama sesudah clone aktif

- Langkah: Di Muse utama, kirim pesan dan terima balasan.
- Hasil yang diharapkan: Chat utama tetap normal, tidak tertukar dengan clone.
- Tanda gagal: Chat utama terganggu, tertukar akun, atau error sesudah clone aktif.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 15. Notifikasi clone masuk

- Langkah: Kunci layar, picu pesan/balasan untuk akun clone, tunggu notifikasinya. Catat berapa lama sampai muncul.
- Hasil yang diharapkan: Notifikasi clone muncul dan bisa dibuka ke akun yang benar.
- Tanda gagal: Notifikasi clone tidak muncul, sangat tertahan, atau membuka akun utama.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 16. Notifikasi utama tetap masuk

- Langkah: Kunci layar, picu pesan/balasan untuk akun utama, tunggu notifikasinya.
- Hasil yang diharapkan: Notifikasi utama tetap muncul seperti sebelum ada clone.
- Tanda gagal: Notifikasi utama berhenti/tertahan sesudah clone dibuat.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 17. Kamera, galeri, dan lampiran di clone

- Langkah: Di clone, lampirkan foto dari galeri dan ambil foto dari kamera bila fitur itu ada.
- Hasil yang diharapkan: Galeri/kamera bisa dibuka dari clone dan lampiran terkirim.
- Tanda gagal: Izin ditolak terus, galeri kosong, atau aplikasi crash saat melampirkan.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 18. Mikrofon / pesan suara di clone

- Langkah: Bila Muse clone punya fitur suara, rekam dan kirim pesan suara singkat.
- Hasil yang diharapkan: Mikrofon bekerja di clone tanpa mengganggu utama.
- Tanda gagal: Mikrofon tidak bisa dipakai atau izinnya bentrok dengan utama. Bila fiturnya memang tidak ada, catat "tidak ada fitur suara" sebagai catatan, bukan gagal clone.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

## Tahap 6 — Keluar, update, hapus, dan performa

### 19. Logout clone tidak mengeluarkan utama

- Langkah: Logout dari Muse clone, lalu buka Muse utama.
- Hasil yang diharapkan: Clone keluar, Muse utama tetap login akun utama.
- Tanda gagal: Logout clone ikut mengeluarkan akun utama.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 20. Login lagi di clone sesudah logout

- Langkah: Login lagi akun kedua di clone.
- Hasil yang diharapkan: Clone bisa masuk lagi tanpa masalah, utama tetap aman.
- Tanda gagal: Login ulang ditolak/verifikasi berputar, atau utama ikut terganggu.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 21. Update aplikasi tidak merusak clone

- Langkah: Bila ada update Muse di Play Store, update, lalu buka utama dan clone. Bila belum ada update, catat "belum ada update" dan langkah ini menunggu.
- Hasil yang diharapkan: Sesudah update kedua sesi tetap hidup.
- Tanda gagal: Update membuat clone hilang, sesi mati, atau clone berubah jadi akun utama.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 22. Hapus clone

- Langkah: Hapus salinan Muse clone lewat menu clone bawaan/Work Profile yang sama seperti saat membuatnya. Ingat: data clone bisa ikut hilang, itu wajar.
- Hasil yang diharapkan: Clone terhapus bersih, ikon keduanya hilang.
- Tanda gagal: Clone tidak bisa dihapus atau penghapusan error.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 23. Muse utama utuh sesudah clone dihapus

- Langkah: Buka Muse utama sesudah clone dihapus, kirim pesan uji.
- Hasil yang diharapkan: Akun utama, chat, dan notifikasi utuh seperti sebelum uji.
- Tanda gagal: Data/sesi utama ikut hilang atau berubah sesudah clone dihapus.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

### 24. Baterai, RAM, dan panas terasa wajar

- Langkah: Selama uji, perhatikan apakah HP terasa jauh lebih panas, boros baterai, atau lemot di Helio G99 saat kedua Muse dipakai bergantian.
- Hasil yang diharapkan: Pemakaian dua Muse terasa wajar untuk HP ini.
- Tanda gagal: HP cepat panas/boros/lemot sampai mengganggu — catat kejadiannya.
- Hasil: [ ] Lulus  [ ] Gagal — Catatan: …

---

## Cara membaca hasil

- **Semua langkah inti lulus** (terutama 7, 8, 9, 10, 15, 19, 23): clone Muse terbukti aman di HP CASANOVA lewat jalur yang diuji, label di web/APK boleh diubah menjadi didukung untuk jalur itu, dengan catatan hasil ujinya.
- **Ada langkah inti gagal**: label tetap "clone belum didukung", dan catatan gagalnya jadi bahan perbaikan/keputusan berikutnya. Kegagalan di satu jalur (mis. clone bawaan) belum tentu gagal di jalur lain (Work Profile) — catat jalurnya.
- Kirim hasil uji ke NOMU (di web APEX Clone ada tombol **Salin hasil uji** di layar Checklist Uji Sesi Muse) supaya label dan desain diperbarui berdasarkan bukti, bukan tebakan.
