# Serah-terima APEX Clone ke SYLUS (14 Des 2026)

Atas perintah langsung BRO/CASANOVA 14 Des 2026 23.36 WIB: SYLUS diberi hak akses penuh APEX Clone dan dialah yang bekerja untuk bagian itu. NOMU mundur total dari APEX Clone karena proyek lain, hanya membantu bila SYLUS/BRO minta.

- Web hidup: https://apex-clone.pages.dev (Cloudflare Pages proyek apex-clone, deploy via helper pages_deploy konektor custom.cloudflare-mikarya, _headers terlampir, verifikasi header live + hash + render).
- Source di folder ini: web/index.html, web/robots.txt, desain-apex-clone-v1.md, CHECKLIST-UJI-SESI-MUSE.md, README.md.
- Ikon resmi aplikasi (wa/ig/tt/claude/shopee .png, artwork App Store 12 Des 2026) disimpan sebagai web/icons/*.png.b64 karena jalur unggah snapshot hanya menerima teks UTF-8. Pulihkan: base64 -d wa.png.b64 > wa.png (dst).
- Status: audit kekurangan diperbaiki; logo ikon resmi persis (konfirmasi BRO belum tercatat); checklist uji sesi Muse 24 langkah menunggu hasil uji HP BRO; clone/Work Profile/pintasan/PIN asli masih simulasi berlabel jujur; APK belum dibangun (web dulu atas perintah BRO).
- Keputusan terbuka: kartu target Shopee; clone CONTOH "WA Toko" vs batas asli+1; status ruang clone tidak reset.
- Batas jujur: token/kredensial Cloudflare & Supabase NOMU tidak bisa diteruskan ke Muse lain. Agar SYLUS bisa deploy sendiri, BRO perlu menyambungkan akun Cloudflare yang sama di akun Muse SYLUS (konektor custom.cloudflare-mikarya).
