# PO Sate Beringin (01-frontend)

Aplikasi pencatat pesanan pre-order (PO) untuk Sate Beringin Pak Mail. Fokus: **tidak ada PO yang terlupa**.

## Fitur
- Catat PO: nama, HP (opsional), pesanan **SB** sate besar (Rp1.800), **SK** sate kecil (Rp1.200), **L** lontong (Rp2.000), **SL** sate lontong (besar/kecil, paket 15rb = 7 sate + 1 lontong, 20rb = 10 + 1, kecil 10rb = 7 + 1, atau custom).
- Pesan berdasarkan jumlah atau nominal (mis. Rp400.000 sate = sekitar 223 tusuk, dibulatkan ke atas).
- Daftar PO urut tanggal dan jam ambil; tab Hari ini / Besok / Mendatang / Riwayat; cari nama/HP/alamat/nomor.
- Lihat, ubah, batalkan, tandai selesai, aktifkan lagi.
- Peringatan PO dobel (nama atau HP sama).
- Pembayaran: Belum/DP/Lunas dan Cash/QRIS/Transfer; biaya packing (wadah).
- Diambil (rumah/warung, siapa yang ambil) atau diantar (alamat, siapa yang antar).
- "Dicatat oleh" supaya tahu harus tanya ke siapa.
- Login akun bersama (mode Supabase): tanpa login data tidak bisa dibaca.
- Pengingat: H-1 jam 09.00, hari-H jam 05.00, 1 jam sebelum. Di dalam aplikasi (lonceng) dan, jika server disiapkan, notifikasi HP (Web Push).

## Menjalankan
```
npm install
npm run dev        # http://localhost:3000
npm run lint
npx tsx --test src/lib/logic.test.ts
npm run build && npm start
```
Tanpa `.env.local`, aplikasi jalan di **mode lokal**: mulai kosong, data tersimpan di HP/browser itu saja. Untuk data bersama di semua HP, hubungkan ke Supabase (lihat `docs/integrasi.md`).

## Struktur
- `src/lib`: logika murni (harga, nominal, dobel, validasi, pengingat, waktu WIB) + `data/` (adapter lokal & Supabase)
- `src/components`: tampilan; `src/app/api`: subscribe push dan endpoint cron
- `supabase/schema.sql`, `docs/`, `.interface-design/system.md` (sistem desain)

Panduan: `docs/panduan-pengguna.md`. Aktivasi Supabase/notifikasi/deploy: `docs/integrasi.md`. Hasil uji: `docs/hasil-uji.md`. Catatan perubahan untuk tim/logbook: `docs/perubahan-berdasarkan-review-umkm.md`.
