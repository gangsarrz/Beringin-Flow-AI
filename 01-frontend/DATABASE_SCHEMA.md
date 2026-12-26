# Database Schema — Beringin Flow AI (SQLite)

Skema database relasional untuk backend Express.js menggunakan **SQLite** berdasarkan kebutuhan di [API_CONTRACT.md](./API_CONTRACT.md).

---

## Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    users ||--o{ orders : "creates / handles"
    categories ||--o{ menus : "contains"
    orders ||--|{ order_items : "has"
    menus ||--o{ order_items : "referenced in"

    users {
        TEXT id PK
        TEXT username UK
        TEXT password_hash
        TEXT name
        TEXT role
        TEXT created_at
    }

    categories {
        TEXT id PK
        TEXT name UK
        INTEGER sort_order
        TEXT created_at
    }

    menus {
        TEXT id PK
        TEXT category_id FK
        TEXT name
        INTEGER price
        TEXT unit
        INTEGER is_available
        TEXT created_at
        TEXT updated_at
    }

    orders {
        TEXT id PK
        TEXT order_number UK
        TEXT customer_name
        TEXT source
        TEXT status
        TEXT pickup_time
        TEXT notes
        INTEGER total_amount
        INTEGER is_paid
        TEXT payment_method
        INTEGER amount_paid
        INTEGER change_amount
        TEXT paid_at
        TEXT created_by FK
        TEXT created_at
        TEXT updated_at
    }

    order_items {
        TEXT id PK
        TEXT order_id FK
        TEXT menu_id FK
        TEXT menu_name
        INTEGER unit_price
        INTEGER quantity
        INTEGER subtotal
        TEXT notes
    }

    receipt_settings {
        TEXT id PK
        TEXT store_name
        TEXT store_address
        TEXT store_phone
        TEXT paper_size
        TEXT blocks_json
        TEXT footer_note
        TEXT updated_at
    }
```

---

## Detail Tabel

### 1. `users`
Menyimpan akun pengguna dan peran (`owner`, `kasir`, `dapur`).

| Kolom | Tipe | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `TEXT` | `PRIMARY KEY` | UUID / ID unik user |
| `username` | `TEXT` | `UNIQUE NOT NULL` | Username login |
| `password_hash` | `TEXT` | `NOT NULL` | Hash password (bcrypt/argon2) |
| `name` | `TEXT` | `NOT NULL` | Nama tampilan |
| `role` | `TEXT` | `NOT NULL` | `'owner' \| 'kasir' \| 'dapur'` |
| `created_at` | `TEXT` | `NOT NULL` | ISO 8601 timestamp |

### 2. `categories`
Menyimpan kategori menu (mis. Sate, Lontong, Minuman).

| Kolom | Tipe | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `TEXT` | `PRIMARY KEY` | UUID / ID kategori |
| `name` | `TEXT` | `UNIQUE NOT NULL` | Nama kategori |
| `sort_order` | `INTEGER` | `DEFAULT 0` | Urutan tampil |
| `created_at` | `TEXT` | `NOT NULL` | ISO 8601 timestamp |

### 3. `menus`
Menyimpan daftar item menu yang dijual.

| Kolom | Tipe | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `TEXT` | `PRIMARY KEY` | UUID / ID menu |
| `category_id` | `TEXT` | `NOT NULL, FOREIGN KEY -> categories(id)` | Relasi ke kategori |
| `name` | `TEXT` | `NOT NULL` | Nama menu |
| `price` | `INTEGER` | `NOT NULL` | Harga satuan (Rupiah) |
| `unit` | `TEXT` | `NOT NULL` | Satuan (`tusuk`, `porsi`, `gelas`, dll.) |
| `is_available` | `INTEGER` | `NOT NULL DEFAULT 1` | `1` = tersedia, `0` = habis |
| `created_at` | `TEXT` | `NOT NULL` | ISO 8601 timestamp |
| `updated_at` | `TEXT` | `NOT NULL` | ISO 8601 timestamp |

### 4. `orders`
Menyimpan data pesanan (pre-order WhatsApp & on-site) beserta status produksi dan pembayaran.

| Kolom | Tipe | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `TEXT` | `PRIMARY KEY` | UUID / ID pesanan |
| `order_number` | `TEXT` | `UNIQUE NOT NULL` | Nomor antrean/nota (mis. `ORD-001`) |
| `customer_name` | `TEXT` | `NOT NULL` | Nama pelanggan |
| `source` | `TEXT` | `NOT NULL` | `'whatsapp' \| 'onsite'` |
| `status` | `TEXT` | `NOT NULL DEFAULT 'pending'` | `'pending' \| 'diproses' \| 'selesai' \| 'dibatalkan'` |
| `pickup_time` | `TEXT` | `NULL` | Jam pengambilan (mis. `18:30` atau ISO) |
| `notes` | `TEXT` | `NULL` | Catatan umum pesanan |
| `total_amount` | `INTEGER` | `NOT NULL DEFAULT 0` | Total tagihan (Rupiah) |
| `is_paid` | `INTEGER` | `NOT NULL DEFAULT 0` | `0` = belum lunas, `1` = lunas |
| `payment_method` | `TEXT` | `NULL` | `'cash' \| 'qris' \| 'transfer'` |
| `amount_paid` | `INTEGER` | `NULL` | Nominal dibayar |
| `change_amount` | `INTEGER` | `NULL` | Kembalian |
| `paid_at` | `TEXT` | `NULL` | Waktu pembayaran (ISO 8601) |
| `created_by` | `TEXT` | `NULL, FOREIGN KEY -> users(id)` | Staf yang menginput |
| `created_at` | `TEXT` | `NOT NULL` | ISO 8601 timestamp |
| `updated_at` | `TEXT` | `NOT NULL` | ISO 8601 timestamp |

### 5. `order_items`
Menyimpan detail item per pesanan (snapshot nama & harga saat transaksi agar aman jika harga menu berubah).

| Kolom | Tipe | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `TEXT` | `PRIMARY KEY` | UUID / ID item |
| `order_id` | `TEXT` | `NOT NULL, FOREIGN KEY -> orders(id) ON DELETE CASCADE` | Relasi ke pesanan |
| `menu_id` | `TEXT` | `NULL, FOREIGN KEY -> menus(id) ON DELETE SET NULL` | Relasi ke master menu |
| `menu_name` | `TEXT` | `NOT NULL` | Snapshot nama menu |
| `unit_price` | `INTEGER` | `NOT NULL` | Snapshot harga satuan |
| `quantity` | `INTEGER` | `NOT NULL` | Jumlah item |
| `subtotal` | `INTEGER` | `NOT NULL` | `unit_price * quantity` |
| `notes` | `TEXT` | `NULL` | Catatan khusus item (mis. `pedas`, `tanpa bawang`) |

### 6. `receipt_settings`
Menyimpan konfigurasi printer thermal & urutan blok struk (`PrinterConfig`).

| Kolom | Tipe | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `TEXT` | `PRIMARY KEY` | Default `'default'` |
| `store_name` | `TEXT` | `NOT NULL` | Nama toko di header struk |
| `store_address` | `TEXT` | `NULL` | Alamat toko |
| `store_phone` | `TEXT` | `NULL` | Nomor telepon toko |
| `paper_size` | `TEXT` | `NOT NULL DEFAULT '58mm'` | `'58mm' \| '80mm'` |
| `blocks_json` | `TEXT` | `NOT NULL` | JSON array urutan & visibilitas blok struk |
| `footer_note` | `TEXT` | `NULL` | Pesan penutup di bawah struk |
| `updated_at` | `TEXT` | `NOT NULL` | ISO 8601 timestamp |
