<div align="center">
  <img src="frontend/public/assets/brand/logo-header.webp" alt="Logo Sate Beringin Pak Mail" width="320" />

  # Sistem Manajemen Pesanan Terpadu — Sate Beringin Pak Mail

  **Real-Time Order Management System untuk Efisiensi Pre-Order WhatsApp dan Transaksi On-Site**

  [![Asah 2026](https://img.shields.io/badge/Program-Asah%202026-0B57D0?style=flat-square)](https://dicoding.com)
  [![Team ID](https://img.shields.io/badge/Team%20ID-A26--CS279-1B4332?style=flat-square)](#tim-pengembang-a26-cs279)
  [![Next.js](https://img.shields.io/badge/Framework-Next.js-000000?style=flat-square&logo=next.js)](https://nextjs.org)
  [![SQLite](https://img.shields.io/badge/Database-SQLite-003B57?style=flat-square&logo=sqlite)](https://www.sqlite.org)
  [![Status](https://img.shields.io/badge/Status-MVP%20Development-orange?style=flat-square)](#jadwal-pengerjaan-4-minggu)
</div>

---

## Deskripsi Singkat

**Sistem Manajemen Pesanan Terpadu Sate Beringin Pak Mail** adalah aplikasi *full-stack* berbasis web yang dikembangkan oleh **Tim A26-CS279** dalam program **Asah 2026** (led by Dicoding, supported by GoTo). Sistem ini menjadi pusat pengelolaan pesanan secara *real-time* untuk mengatasi kendala pencatatan manual dan pesan *pre-order* WhatsApp berformat teks bebas.

Dibangun menggunakan **Next.js** (sebagai *frontend* sekaligus *backend*) dan **SQLite** sebagai basis data yang ringan serta mudah dikelola, sistem ini juga mengintegrasikan **AI Pipeline (Klasifikasi Intent & Ekstraksi Entitas)** untuk membantu pemilik usaha, staf/kasir, dan bagian dapur mengurangi risiko pesanan terlewat, kesalahan produksi, pemborosan bahan baku, serta ketidakakuratan penagihan.

---

## Latar Belakang & Masalah

Pada jam sibuk, **Sate Beringin Pak Mail** menghadapi beberapa kendala operasional:
- Pesanan masuk melalui WhatsApp dalam format teks bebas (campuran Bahasa Indonesia, Jawa, singkatan, dan emoji).
- Pesanan langsung (*on-site*) masih dicatat secara manual di buku atau papan tulis.
- Perubahan jumlah, waktu pengambilan, dan pembatalan pesanan disampaikan secara lisan ke dapur sehingga berisiko tidak tercatat dengan baik dan menimbulkan duplikasi atau kesalahan produksi.

---

## Fitur Utama (MVP)

1. **Pemrosesan Pesan WhatsApp Berbasis AI (Copy-Paste + AI Pipeline)**
   - Staf menyalin teks pesan pesanan WhatsApp ke aplikasi.
   - **Klasifikasi Intent** mengidentifikasi jenis pesan: `pesanan baru`, `ubah`, `batal`, atau `non-pesanan`.
   - **Ekstraksi Entitas (Generative AI)** mengubah teks bebas Bahasa Indonesia/Jawa menjadi data JSON terstruktur (menu, jumlah, catatan, jam ambil) dan menandai *field* wajib yang masih kosong.
   - **Form Pratinjau & Validasi Staf** memastikan data sudah akurat sebelum disimpan ke database.
2. **Input Pesanan On-Site**
   - Formulir ringan dan ramah HP untuk mencatat transaksi langsung di toko oleh staf/kasir.
3. **Manajemen Perubahan & Pembatalan Terhubung**
   - Memperbarui jumlah sate, lontong, atau waktu pengambilan yang langsung terhubung ke *record* pesanan lama tanpa duplikasi data.
4. **Dashboard Antrean Dapur & Akumulasi Produksi Real-Time**
   - Menampilkan antrean pesanan terurut berdasarkan jam pengambilan secara *real-time*.
   - Menghitung otomatis akumulasi total tusuk sate dan lontong yang harus diproduksi.
   - Pembaruan status produksi: `pending` → `diproses` → `selesai`.
5. **Modul Kasir & Cetak Nota Thermal**
   - Menghitung total tagihan otomatis (*pay-at-the-end*), memperbarui status pembayaran menjadi `Lunas`, serta mencetak nota/ringkasan produksi format thermal ringan.
6. **Analisis Data & Rekomendasi Produksi (Data Science)**
   - Menyajikan *insight* jam sibuk, pola pesanan rombongan, dan rasio revisi/batal bagi pemilik usaha.

---

## Alur Penggunaan Sistem

1. **Penerimaan Pesanan:** Pelanggan memesan lewat WhatsApp (*pre-order*) atau datang langsung (*on-site*).
2. **Pemrosesan & Konfirmasi:** Pesan WhatsApp diproses oleh layanan FastAPI AI dan divalidasi oleh staf; pesanan *on-site* diinput manual dan dikonfirmasi staf.
3. **Penyimpanan & Pengelolaan:** Pesanan tersimpan di database **SQLite** melalui *API Route / Server Actions* **Next.js** dan tampil di dashboard antrean.
4. **Proses Produksi:** Dapur memantau antrean serta akumulasi produksi, lalu memperbarui status pesanan (`pending` → `diproses` → `selesai`).
5. **Pembayaran & Penyelesaian:** Kasir melihat rincian tagihan, mencetak nota thermal, dan memperbarui status pembayaran menjadi `Lunas`.

---

## Arsitektur & Tech Stack

| Lapisan | Teknologi | Fungsi |
| :--- | :--- | :--- |
| **Frontend & Backend** | **Next.js** | Antarmuka web ringan (ramah HP), API Routes / Server Actions, autentikasi peran, dan logika transaksi |
| **Database** | **SQLite** | Penyimpanan lokal/terpadu yang ringan untuk data pesanan, status produksi, dan transaksi |
| **AI Service** | FastAPI | REST API terpisah untuk serving model klasifikasi intent & ekstraksi GenAI |
| **Machine Learning** | scikit-learn / Model Teks Pralatih | Klasifikasi intent pesan WhatsApp |
| **Generative AI** | Gemini API | Ekstraksi entitas pesanan (Indonesia & Jawa) ke format JSON |
| **Data Science** | Pandas, Jupyter / Google Colab | *Data wrangling*, anonimisasi, dan EDA |
| **Deployment** | Vercel / VPS & Render / Railway | Hosting untuk aplikasi web dan layanan AI |

---

## Batasan Sistem (Di Luar Cakupan MVP)

Fitur berikut **tidak termasuk** dalam pengembangan MVP 4 minggu:
- Integrasi otomatis langsung dengan WhatsApp Business API (menggunakan *copy-paste* manual).
- Integrasi platform *online delivery* (GoFood, GrabFood, Shopee Food).
- Manajemen stok bahan baku dan inventaris restoran.
- Sistem akuntansi dan laporan keuangan lengkap.
- Aplikasi mobile native (Android/iOS) dan sistem multi-cabang.
- *Payment gateway* / pembayaran online otomatis.
- Chatbot layanan pelanggan di luar proses pemesanan.

---

## Privasi & Keamanan Data

- **Tidak ada data pribadi (PII) asli** pelanggan (nama, nomor WhatsApp, alamat) yang disimpan di dalam repositori ini, README, atau dataset publik.
- Seluruh dataset latih dan pengujian menggunakan data yang telah disamarkan dengan *placeholder* (`NAMA`, `ALAMAT`, `NOMOR`) atau data contoh fiktif.
- File database SQLite lokal produksi (`.db` / `.sqlite`), API Key, dan kredensial dikelola melalui *environment variables* (`.env`) dan dikecualikan lewat `.gitignore`.
- Saat memanggil layanan AI, hanya teks pesanan yang dikirim tanpa menyertakan nomor telepon pelanggan.

---

## Jadwal Pengerjaan (4 Minggu)

| Minggu | Periode | Fokus Utama | Target Hasil |
| :--- | :--- | :--- | :--- |
| **Minggu 1** | 20 Nov – 26 Nov 2026 | Pengumpulan & pelabelan chat, *data dictionary*, desain DB SQLite & mockup, kontrak API | Dataset berlabel, skema DB, repositori, kontrak API |
| **Minggu 2** | 27 Nov – 3 Des 2026 | *Data wrangling*, pelatihan & perbandingan model, endpoint AI, input *on-site* | Analisis awal, 2 model terbandingkan, endpoint AI & CRUD dasar |
| **Minggu 3** | 4 Des – 10 Des 2026 | Integrasi REST API ke form pratinjau, dashboard antrean, status dapur, kasir, deployment | Alur utama berjalan *end-to-end* |
| **Minggu 4** | 11 Des – 18 Des 2026 | Pengujian menyeluruh, UAT bersama UMKM, perbaikan *bug*, dokumentasi | Aplikasi stabil & siap didemonstrasikan |

---

## Tim Pengembang (A26-CS279)

| ID | Nama Lengkap | Learning Path | Peran Utama |
| :--- | :--- | :--- | :--- |
| `FS321B6Y0654` | Gangsar Rizkiyansah | Full-Stack (FS) | Desain Database SQLite, Autentikasi, Backend Next.js & Dashboard Antrean |
| `FS013B6X1674` | Sri Wulandari | Full-Stack (FS) | Antarmuka Next.js (Ringan), Dashboard Dapur & Modul Kasir |
| `DS312B6X1414` | Orisa Illa Sativa | Data Science (DS) | Pengumpulan Data, Anonimisasi & *Data Dictionary* |
| `DS312B6X1313` | Nadia Putri Anggraini | Data Science (DS) | *Exploratory Data Analysis* (EDA) & Rekomendasi Produksi |
| `AE321B6Y0865` | Kartiko Damarjati | AI Engineering (AE) | Ekstraksi Entitas GenAI & REST API Layanan AI (FastAPI) |
| `AE312B6X0386` | Connary Zahra Rameyzanawa | AI Engineering (AE) | Model Klasifikasi Intent & Evaluasi Komparatif |

---

## Dokumentasi & Tautan

- **Dokumen Use Case:** [Google Docs — Use Case Sate Beringin Pak Mail](https://docs.google.com/document/d/1HGc3mtFslJ_2Wui4MPxrllh5r1Tihh33yg2jH3C70F8/edit?usp=sharing)
- **Prototipe UI / Live Demo:** *(Tambahkan tautan publik setelah deployment)*
