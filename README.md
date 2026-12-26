<div align="center">
  <img src="01-frontend/public/assets/brand/favicon.jpg" alt="Logo Sate Beringin Pak Mail" width="150" />

  # Sistem Manajemen Pesanan Terpadu — Sate Beringin Pak Mail

  **Real-Time Order Management System untuk Efisiensi Pre-Order WhatsApp dan Transaksi On-Site**

  [![Asah 2026](https://img.shields.io/badge/Program-Asah%202026-0B57D0?style=flat-square)](https://dicoding.com)
  [![Team ID](https://img.shields.io/badge/Team%20ID-A26--CS279-1B4332?style=flat-square)](#tim-pengembang-a26-cs279)
  [![Next.js](https://img.shields.io/badge/Frontend-Next.js%2016-000000?style=flat-square&logo=next.js)](https://nextjs.org)
  [![Bun & Express](https://img.shields.io/badge/Backend-Bun%20%2B%20Express-FBF0DF?style=flat-square&logo=bun)](https://bun.sh)
  [![FastAPI](https://img.shields.io/badge/AI%20Service-FastAPI-009688?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com)
  [![SQLite](https://img.shields.io/badge/Database-SQLite-003B57?style=flat-square&logo=sqlite)](https://www.sqlite.org)
  [![Status](https://img.shields.io/badge/Status-Live%20Production-brightgreen?style=flat-square)](https://sateberingin.my.id/)
  [![Live Demo](https://img.shields.io/badge/Live%20App-sateberingin.my.id-0B57D0?style=flat-square)](https://sateberingin.my.id/)
</div>

---

## Daftar Isi

1. [Ringkasan Proyek](#ringkasan-proyek)
2. [Cara Instalasi dan Penyiapan Proyek](#cara-instalasi-dan-penyiapan-proyek)
   - [Prasyarat (Prerequisites)](#prasyarat-prerequisites)
   - [Langkah Instalasi](#langkah-instalasi)
   - [Konfigurasi Environment](#konfigurasi-environment)
   - [Penyiapan Database & Model AI](#penyiapan-database--model-ai)
   - [Cara Menjalankan Aplikasi](#cara-menjalankan-aplikasi)
3. [Petunjuk Penggunaan](#petunjuk-penggunaan)
   - [Alur Pemakaian Fitur Utama](#alur-pemakaian-fitur-utama)
   - [Contoh Request & Response API](#contoh-request--response-api)
   - [Verifikasi Aplikasi Berjalan](#verifikasi-aplikasi-berjalan)
4. [Informasi Penting Lainnya Terkait Proyek](#informasi-penting-lainnya-terkait-proyek)
   - [Arsitektur, Struktur Folder & Tech Stack](#arsitektur-struktur-folder--tech-stack)
   - [Ringkasan Endpoint API & Skema Database](#ringkasan-endpoint-api--skema-database)
   - [Pengujian & Build](#pengujian--build)
   - [Troubleshooting Singkat](#troubleshooting-singkat)
   - [Status Proyek & Batasan MVP](#status-proyek--batasan-mvp)
   - [Privasi & Keamanan Data](#privasi--keamanan-data)
   - [Tim Pengembang (A26-CS279)](#tim-pengembang-a26-cs279)
   - [Dokumentasi & Tautan](#dokumentasi--tautan)

---

## Ringkasan Proyek

**Sistem Manajemen Pesanan Terpadu Sate Beringin Pak Mail** (`Beringin-Flow-AI`) adalah aplikasi *full-stack* berbasis web yang dikembangkan oleh **Tim A26-CS279** dalam program **Asah 2026** (led by Dicoding, supported by GoTo). Aplikasi ini telah dideploy secara publik dan dapat diakses langsung melalui **[https://sateberingin.my.id/](https://sateberingin.my.id/)**.

### Masalah yang Diselesaikan
Pada jam sibuk, operasional **Sate Beringin Pak Mail** menghadapi beberapa kendala:
- Pesanan *pre-order* masuk lewat WhatsApp dalam format teks bebas (campuran Bahasa Indonesia, Jawa, singkatan, dan emoji).
- Transaksi langsung (*on-site*) dicatat secara manual di buku atau papan tulis.
- Revisi jumlah, perubahan jam ambil, dan pembatalan sering disampaikan secara lisan ke dapur sehingga berisiko menimbulkan duplikasi, salah produksi, atau kesalahan penagihan.

### Target Pengguna
- **Pemilik (`PEMILIK` / `owner`)**: memantau ringkasan penjualan, jam sibuk, manajemen menu & kategori, manajemen akun pengguna, serta pengaturan nota.
- **Staf Kasir (`KASIR` / `kasir`)**: menginput pesanan *on-site* maupun WhatsApp, memproses pembayaran, dan mencetak nota thermal.
- **Staf Dapur (`DAPUR` / `dapur`)**: memantau antrean pesanan berdasarkan jam pengambilan dan akumulasi produksi tusuk sate & lontong.

### Fitur Utama yang Sudah Berjalan
1. **Ekstraksi Pesan WhatsApp Berbasis AI**: klasifikasi intent (`pesanan_baru`, `ubah`, `batal`, `non_pesanan`) dengan model `LinearSVC` (`scikit-learn`) dan ekstraksi entitas JSON menggunakan Gemini API, lengkap dengan form pratinjau/validasi staf.
2. **Input Pesanan On-Site**: form transaksi cepat berbasis katalog menu dan keranjang.
3. **Dashboard Antrean Dapur Real-Time**: pengurutan pesanan berdasarkan jam ambil, akumulasi total tusuk sate & lontong, serta pembaruan status (`PENDING` → `DIPROSES` → `SELESAI` / `DIBATALKAN`).
4. **Modul Kasir & Cetak Nota Thermal**: perhitungan total/kembalian, pelunasan pembayaran, pengaturan layout struk (`58mm` / `80mm`), dan cetak nota via browser.
5. **Manajemen Menu & Kategori (CRUD)**: tambah, ubah, hapus kategori (beserta ikon & warna) dan item menu (beserta foto & status ketersediaan stok).
6. **Rekap & Insight Pemilik**: ringkasan metrik pesanan dan analitik periode (`DAILY`, `WEEKLY`, `MONTHLY`).

---

## Cara Instalasi dan Penyiapan Proyek

### Prasyarat (Prerequisites)

| Kebutuhan | Versi / Catatan | Digunakan Oleh |
| :--- | :--- | :--- |
| **Bun** | `>= 1.x` (image Docker memakai `oven/bun:1-slim` / `1-alpine`) | `02-backend` (wajib), `01-frontend` (opsional/Docker) |
| **Node.js & npm** | `>= 20` | `01-frontend` (jika dijalankan lokal tanpa Bun) |
| **Python & pip** | `>= 3.12` (image Docker memakai `python:3.12-slim`) | `03-ai-service`, `04-data-science` |
| **Docker & Docker Compose** | Versi terbaru (opsional) | Menjalankan seluruh service via container |
| **Gemini API Key** | Akun Google AI Studio | `03-ai-service` (ekstraksi entitas WhatsApp) |

### Langkah Instalasi

1. **Clone repositori dan masuk ke direktori proyek:**
   ```bash
   git clone <URL_REPOSITORI_GITHUB_ANDA>
   cd Beringin-Flow-AI
   ```

2. **Instalasi dependensi Backend (`02-backend`):**
   ```bash
   cd 02-backend
   bun install
   cd ..
   ```

3. **Instalasi dependensi Frontend (`01-frontend`):**
   ```bash
   cd 01-frontend
   npm install
   # atau: bun install
   cd ..
   ```

4. **Instalasi dependensi AI Service (`03-ai-service`):**
   ```bash
   cd 03-ai-service
   python -m venv .venv
   # Windows (PowerShell):
   .venv\Scripts\Activate.ps1
   # Linux/macOS:
   # source .venv/bin/activate
   pip install -r requirements.txt
   cd ..
   ```

### Konfigurasi Environment

Salin berkas `.env.example` menjadi `.env` di masing-masing service:

```powershell
# Windows PowerShell
Copy-Item 01-frontend\.env.example 01-frontend\.env
Copy-Item 02-backend\.env.example 02-backend\.env
Copy-Item 03-ai-service\.env.example 03-ai-service\.env
```

```bash
# Linux / macOS
cp 01-frontend/.env.example 01-frontend/.env
cp 02-backend/.env.example 02-backend/.env
cp 03-ai-service/.env.example 03-ai-service/.env
```

#### 1. `01-frontend/.env`

| Variabel | Fungsi | Wajib | Contoh Aman | Sumber / Catatan |
| :--- | :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | Base URL backend Express | Ya | `http://localhost:3001` (lokal) / `https://sateberingin.my.id` atau subdomain API (produksi) | Harus di-set sebelum `next build` karena dibundle saat build |
| `NEXT_PUBLIC_AI_SERVICE_URL` | Base URL layanan AI FastAPI | Opsional | `http://localhost:8000` | Sesuaikan dengan port `03-ai-service` |
| `NEXT_PUBLIC_APP_NAME` | Nama aplikasi di UI | Opsional | `"Beringin Flow AI"` | Bebas sesuai nama aplikasi |

#### 2. `02-backend/.env`

| Variabel | Fungsi | Wajib | Contoh Aman | Sumber / Catatan |
| :--- | :--- | :--- | :--- | :--- |
| `NODE_ENV` | Mode runtime Express | Ya | `development` | `development` atau `production` |
| `HOST` | Host bind server | Ya | `0.0.0.0` | Default `0.0.0.0` |
| `PORT` | Port internal server backend | Ya | `3001` | Default `3001` |
| `HOST_PORT` | Port host yang diekspos Docker | Opsional | `3001` | Dipakai oleh `02-backend/compose.yaml` |
| `CORS_ORIGIN` | Origin frontend yang diizinkan | Ya | `http://localhost:3000` (lokal) / `https://sateberingin.my.id` (produksi) | Harus sama persis dengan URL akses browser (tanpa trailing slash) |
| `DATABASE_PATH` | Lokasi file database SQLite | Ya | `./data/beringin.db` | Docker memakai `/app/data/beringin.db` |
| `AUTO_MIGRATE` | Flag auto-migrasi skema DB | Opsional | `true` | Default `true` |
| `AI_SERVICE_URL` | URL endpoint `03-ai-service` | Ya | `http://localhost:8000` (lokal) / `http://backend-ai:8000` (Docker) | Sesuai port `03-ai-service` (`8000`) |
| `DS_SERVICE_URL` | URL layanan Data Science | Opsional | `http://localhost:8002` | Disiapkan untuk integrasi layanan DS |
| `SERVICE_REQUEST_TIMEOUT_MS` | Timeout panggilan ke service AI (ms) | Opsional | `30000` | Default di `.env.example` adalah `30000` (fallback kode `5000`) |
| `JWT_SECRET` | Secret penandatanganan token JWT | Ya | `ganti_dengan_string_acak_minimal_32_karakter` | Wajib diganti dengan string acak kuat di produksi |
| `JWT_EXPIRES_IN` | Masa berlaku token JWT | Opsional | `12h` | Contoh: `12h`, `1d` |

#### 3. `03-ai-service/.env`

| Variabel | Fungsi | Wajib | Contoh Aman | Sumber / Catatan |
| :--- | :--- | :--- | :--- | :--- |
| `GEMINI_API_KEY` | API key untuk ekstraksi entitas GenAI | Ya | `AIzaSy...` | Diperoleh dari Google AI Studio |

### Penyiapan Database & Model AI

- **Database SQLite (`02-backend`)**: Tidak memerlukan perintah migrasi manual. Saat `02-backend` dijalankan, fungsi `getDb()` di `02-backend/src/db/database.ts` otomatis membuat tabel, menjalankan migrasi kolom yang diperlukan, serta mengisi data awal (*seed*) jika tabel masih kosong.
- **Akun Seed Default** (tersedia setelah backend pertama kali menyala):

| Username | Role | Password Default | Env Override (Opsional) |
| :--- | :--- | :--- | :--- |
| `owner` | `owner` | `SatePemilik2026!` | `SEED_PEMILIK_PASSWORD` |
| `kasir` | `kasir` | `SateKasir2026!` | `SEED_KASIR_PASSWORD` |
| `dapur` | `dapur` | `SateDapur2026!` | `SEED_DAPUR_PASSWORD` |

- **Model Klasifikasi Intent (`03-ai-service`)**: Model pralatih sudah tersedia di `03-ai-service/models/best_intent_model.joblib` sehingga langsung siap dipakai tanpa melatih ulang.

### Cara Menjalankan Aplikasi

#### Opsi A — Menjalankan Secara Lokal (3 Terminal)

Jalankan sesuai urutan berikut agar koneksi antar-service langsung siap:

1. **Terminal 1 — AI Service (`http://localhost:8000`)**
   ```bash
   cd 03-ai-service
   # pastikan virtual environment aktif
   uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
   ```

2. **Terminal 2 — Backend API (`http://localhost:3001`)**
   ```bash
   cd 02-backend
   bun run dev
   ```

3. **Terminal 3 — Frontend Web (`http://localhost:3000`)**
   ```bash
   cd 01-frontend
   npm run dev
   ```

#### Opsi B — Menjalankan dengan Docker Compose

1. Buat Docker network eksternal `sate-net` (dibutuhkan oleh `03-ai-service/docker-compose.yml`):
   ```bash
   docker network create sate-net
   ```

2. Build dan jalankan seluruh container:
   ```bash
   # 1. AI Service (port 8000)
   cd 03-ai-service && docker compose up -d --build && cd ..

   # 2. Backend (port 3001)
   cd 02-backend && docker compose up -d --build && cd ..

   # 3. Frontend (port 3000)
   cd 01-frontend && docker compose up -d --build && cd ..
   ```

> [!NOTE]
> Jika mengakses UI secara lokal, buka `http://localhost:3000` (bukan `127.0.0.1:3000`) agar sesuai dengan `CORS_ORIGIN` default di `02-backend/.env`. Dokumentasi Swagger AI Service tersedia di `http://localhost:8000/docs`.

---

## Petunjuk Penggunaan

### Alur Pemakaian Fitur Utama

1. **Masuk ke Aplikasi**: Buka **[https://sateberingin.my.id/](https://sateberingin.my.id/)** (atau `http://localhost:3000` saat dijalankan lokal) dan pilih peran (`PEMILIK`, `KASIR`, atau `DAPUR`) pada halaman login.
2. **Input Pesanan**:
   - **Mode On-Site**: Buka tab **+ Input Pesanan**, pilih menu dari katalog, atur jumlah, isi nama pelanggan & waktu ambil, lalu simpan pesanan.
   - **Mode WhatsApp AI**: Tempel teks pesan WhatsApp pada panel ekstraksi AI. Sistem akan memanggil `/api/ai/parse-whatsapp` (yang meneruskan ke `03-ai-service`), menampilkan intent dan hasil ekstraksi (jumlah sate, lontong, catatan, jam ambil), lalu staf memvalidasi sebelum menyimpan.
3. **Pemantauan Dapur**: Buka tab **Dashboard Antrean** untuk melihat urutan pesanan berdasarkan jam pengambilan dan total akumulasi produksi sate/lontong. Ubah status dari `PENDING` → `DIPROSES` → `SELESAI`.
4. **Pembayaran & Cetak Nota**: Pada pesanan yang siap dibayar, buka modal **Kasir**, pilih metode pembayaran, konfirmasi pelunasan, lalu klik cetak untuk mencetak struk thermal (`58mm` atau `80mm`). Pengaturan header/footer dan urutan blok struk bisa diubah di tab **Nota & Printer**.
5. **Kelola Menu & Kategori**: Pada tab **Kelola Menu**, gunakan tombol **Kelola Kategori** untuk CRUD kategori/ikon/warna dan **+ Tambah Menu Baru** untuk menambah atau memperbarui item menu.

### Contoh Request & Response API

#### 1. Login untuk Mendapatkan Token JWT (`POST /api/auth/login`)
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"kasir","password":"SateKasir2026!"}'
```
Contoh response (`200 OK`):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "5b194e71-cd12-4183-9b3a-abc302f163d7",
    "username": "kasir",
    "full_name": "Staf Kasir",
    "name": "Staf Kasir",
    "role": "kasir"
  }
}
```

#### 2. Mengambil Daftar Menu Terproteksi JWT (`GET /api/menus`)
```bash
curl http://localhost:3001/api/menus \
  -H "Authorization: Bearer <TOKEN_JWT>"
```

#### 3. Ekstraksi Pesan WhatsApp Langsung ke AI Service (`POST /api/ai/v1/parse-whatsapp`)
```bash
curl -X POST http://localhost:8000/api/ai/v1/parse-whatsapp \
  -H "Content-Type: application/json" \
  -d '{"sanitized_text":"Mas pesen sate 20 tusuk sama lontong 2 ya, ambil jam 5 sore"}'
```

### Verifikasi Aplikasi Berjalan

Pastikan ketiga layanan merespons dengan normal:

```bash
# 1. Cek Backend API
curl http://localhost:3001/api/v1/health
# Output: {"status":"ok","service":"beringin-flow-backend","timestamp":"..."}

# 2. Cek AI Service
curl http://localhost:8000/health
# Output: {"status":"ok","service":"backend-ai"}

# 3. Cek Frontend
# Buka http://localhost:3000 di browser
```

---

## Informasi Penting Lainnya Terkait Proyek

### Arsitektur, Struktur Folder & Tech Stack

```mermaid
flowchart LR
  U["Pengguna (Pemilik / Kasir / Dapur)"] --> FE["Frontend\nNext.js 16 (:3000)"]
  FE -->|REST API + JWT| BE["Backend\nBun + Express 4 (:3001)"]
  BE --> DB[("SQLite\nberingin.db")]
  BE -->|POST /api/ai/v1/parse-whatsapp| AI["AI Service\nFastAPI (:8000)"]
  AI --> ML["LinearSVC\nbest_intent_model.joblib"]
  AI --> GEM["Gemini API\n(google-genai)"]
```

```text
Beringin-Flow-AI/
├── 01-frontend/               # Aplikasi web Next.js 16 (App Router, React 19, Tailwind CSS)
│   ├── public/assets/         # Aset gambar brand (favicon, logo) & ilustrasi menu
│   ├── src/
│   │   ├── app/               # Layout, global CSS (@media print thermal), entry page
│   │   ├── features/          # Modul UI: auth, queue, order-input, cashier, menu, owner-summary, receipt-settings
│   │   ├── services/          # Klien REST API (apiServices.ts)
│   │   ├── store/             # State management (AppStoreContext & reducers)
│   │   └── utils/             # Fetch wrapper, formatter mata uang, kalkulasi pesanan
│   ├── Dockerfile
│   └── docker-compose.yml
├── 02-backend/                # REST API Express 4 + Bun + SQLite (bun:sqlite)
│   ├── src/
│   │   ├── db/database.ts     # Skema SQLite, auto-migrasi, & seed awal
│   │   ├── integrations/      # Klien integrasi ke 03-ai-service
│   │   ├── middlewares/       # Auth JWT, authorize RBAC, errorHandler, requestLogger
│   │   ├── modules/           # Route handlers: auth, users, orders, menus, categories, owner, receipt, ai, health
│   │   └── app.ts & server.ts # Setup Express (JSON limit 10mb), CORS, Helmet, & entry point server
│   ├── tests/integration/     # Integration test API (bun test)
│   ├── Dockerfile
│   └── compose.yaml
├── 03-ai-service/             # Layanan AI Python 3.12 + FastAPI
│   ├── app/                   # main.py, classifier.py (LinearSVC), extractor.py (google-genai), schemas.py
│   ├── models/                # Model terlatih best_intent_model.joblib
│   ├── requirements.txt
│   ├── Dockerfile
│   └── docker-compose.yml
└── 04-data-science/           # Skrip EDA Python (Pandas, NumPy, Matplotlib) & laporan analisis PDF
```

### Ringkasan Endpoint API & Skema Database

- **Skema Tabel SQLite (`02-backend/src/db/database.ts`)**: `users`, `sessions`, `categories`, `menus`, `orders`, `order_addons`, dan `receipt_settings`.
- **Endpoint Utama Backend (`02-backend/src/routes/index.ts`)**:
  - `GET /health` & `GET /api/v1/health` — *Health check* backend
  - `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me` — Autentikasi JWT
  - `GET/POST/PUT/PATCH/DELETE /api/users` — Manajemen pengguna
  - `GET/POST/PUT/DELETE /api/categories` — CRUD kategori menu
  - `GET/POST/PUT/PATCH/DELETE /api/menus` — CRUD menu & status ketersediaan
  - `GET/POST/PATCH/DELETE /api/orders` — CRUD pesanan, status produksi (`/:id/status`), & pembayaran (`/:id/pay`)
  - `GET /api/owner/summary` — Ringkasan metrik & tren pesanan pemilik
  - `GET/PUT /api/receipt-settings` — Konfigurasi nota thermal
  - `POST /api/ai/parse-whatsapp` — Proxy ekstraksi WhatsApp ke `03-ai-service`

### Pengujian & Build

**Backend (`02-backend`):**
```bash
cd 02-backend
bun test          # Menjalankan integration tests (bun:test)
bun run typecheck # Pengecekan TypeScript (tsc --noEmit)
```

**Frontend (`01-frontend`):**
```bash
cd 01-frontend
npx tsc --noEmit  # Pengecekan tipe TypeScript
npm run lint      # Linting ESLint
npm run build     # Build produksi Next.js
```

### Troubleshooting Singkat

1. **Docker `03-ai-service` gagal start (`network sate-net declared as external, but could not be found`)**
   - **Solusi:** Jalankan `docker network create sate-net` sebelum `docker compose up -d --build`.
2. **Ekstraksi WhatsApp gagal / timeout dari Backend ke AI Service**
   - **Solusi:** Periksa `AI_SERVICE_URL` di `02-backend/.env` (`http://localhost:8000` untuk lokal, atau `http://backend-ai:8000` antar container Docker). Pastikan juga `SERVICE_REQUEST_TIMEOUT_MS` memadai (misal `30000` ms) dan `GEMINI_API_KEY` pada `03-ai-service/.env` valid.
3. **Request frontend diblokir CORS atau perubahan menu/kategori hilang setelah refresh**
   - **Solusi:** Pastikan `CORS_ORIGIN` di `02-backend/.env` cocok dengan origin akses browser (`https://sateberingin.my.id` untuk produksi atau `http://localhost:3000` untuk lokal), dan pastikan `NEXT_PUBLIC_API_URL` sudah di-set sebelum `next build` dijalankan.
4. **Error `no such column: is_active` atau gagal login setelah update database lama**
   - **Solusi:** Restart `02-backend` agar migrasi otomatis `PRAGMA table_info(users)` di `02-backend/src/db/database.ts` menambahkan kolom `is_active`. Jika tabel `users` masih menyimpan hash lama sebelum pembaruan `bcryptjs`, hapus baris di tabel `users` lalu restart backend agar di-seed ulang dengan hash `bcrypt`.

### Status Proyek & Batasan MVP

- **Status:** Tahap **MVP Production** — telah dideploy secara publik di **[https://sateberingin.my.id/](https://sateberingin.my.id/)**.
- **Di luar cakupan MVP:** Integrasi otomatis WhatsApp Business API (menggunakan *copy-paste* manual), integrasi platform *online delivery* (GoFood/GrabFood/ShopeeFood), manajemen stok bahan baku, sistem akuntansi lengkap, aplikasi mobile native, multi-cabang, dan *payment gateway* otomatis.

### Privasi & Keamanan Data

- Tidak ada data pribadi (PII) asli pelanggan yang disimpan di repositori atau dataset publik; seluruh dataset pengujian menggunakan data yang telah disamarkan.
- File database produksi (`.db`), API key, dan secret dikecualikan melalui `.gitignore` dan dikelola lewat `.env`.
- Untuk deployment publik, pastikan `JWT_SECRET` menggunakan string acak yang kuat dan password akun *seed* default (`owner`, `kasir`, `dapur`) segera diganti atau di-override melalui variabel environment `SEED_*_PASSWORD`.

### Tim Pengembang (A26-CS279)

| ID | Nama Lengkap | Learning Path | Peran Utama |
| :--- | :--- | :--- | :--- |
| `FS321B6Y0654` | Gangsar Rizkiyansah | Full-Stack (FS) | Desain Database SQLite, Autentikasi, Backend & Dashboard Antrean |
| `FS013B6X1674` | Sri Wulandari | Full-Stack (FS) | Antarmuka Web Next.js, Dashboard Dapur & Modul Kasir |
| `DS312B6X1414` | Orisa Illa Sativa | Data Science (DS) | Pengumpulan Data, Anonimisasi & *Data Dictionary* |
| `DS312B6X1313` | Nadia Putri Anggraini | Data Science (DS) | *Exploratory Data Analysis* (EDA) & Rekomendasi Produksi |
| `AE321B6Y0865` | Kartiko Damarjati | AI Engineering (AE) | Ekstraksi Entitas GenAI & REST API Layanan AI (FastAPI) |
| `AE312B6X0386` | Connary Zahra Rameyzanawa | AI Engineering (AE) | Model Klasifikasi Intent & Evaluasi Komparatif |

### Dokumentasi & Tautan

- **Aplikasi Live (Produksi):** [https://sateberingin.my.id/](https://sateberingin.my.id/)
- **Dokumen Use Case:** [Google Drive — Use Case Sate Beringin Pak Mail](https://drive.google.com/file/d/1PKdci_L0VSJHp4nRzi2s4Eqlcktl2lQD/view?usp=sharing)
- **Dokumen Project Plan:** [Google Drive — Project Plan Sate Beringin Pak Mail](https://drive.google.com/file/d/1i88zg7e5WdO1OdRUFJrzb1MekvoW3dz_/view?usp=sharing)
- **Akses Pengembangan Lokal:** `http://localhost:3000` (Frontend), `http://localhost:3001` (Backend API), dan `http://localhost:8000/docs` (AI Service Swagger).
