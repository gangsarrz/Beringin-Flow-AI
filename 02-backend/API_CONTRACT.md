# API Contract — Beringin Flow AI (Web Backend)

Base URL: `http://localhost:3001` (dikonfigurasi melalui `NEXT_PUBLIC_API_URL`)

---

## 1. Auth
| Method | Endpoint | Deskripsi | Request Body / Query | Response |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Login user berdasarkan role/akun | `{ username, password }` atau `{ role }` | `{ user, token }` |
| `POST` | `/api/auth/logout` | Logout session | - | `{ message }` |
| `GET` | `/api/auth/me` | Cek user yang sedang login | Header `Authorization` / Cookie | `{ user }` |

---

## 2. Orders & Queue (Antrean & Kasir)
| Method | Endpoint | Deskripsi | Request Body / Query | Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/orders` | Ambil semua pesanan (dipakai di Queue & Owner) | Query: `?status=&source=&search=` | `Order[]` |
| `POST` | `/api/orders` | Buat pesanan baru (On-site / hasil validasi WA) | `{ customerName, source, pickupTime, items, notes, ... }` | `Order` (`201`) |
| `PATCH` | `/api/orders/:id` | Revisi/edit detail pesanan (`REVISE_ORDER`) | `{ customerName?, pickupTime?, items?, notes? }` | `Order` |
| `PATCH` | `/api/orders/:id/status` | Ubah status produksi (`pending` → `diproses` → `selesai` / `batal`) | `{ status }` | `Order` |
| `PATCH` | `/api/orders/:id/pay` | Tandai pesanan lunas di Kasir (`MARK_ORDER_PAID`) | `{ paymentMethod, amountPaid, change }` | `Order` |
| `DELETE` | `/api/orders/:id` | Hapus pesanan | - | `{ message }` |

---

## 3. Menu & Kategori (`MenuCrudView`)
| Method | Endpoint | Deskripsi | Request Body / Query | Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/menus` | Ambil daftar menu | Query: `?categoryId=&available=` | `MenuItem[]` |
| `POST` | `/api/menus` | Tambah menu baru | `{ name, price, categoryId, unit, isAvailable }` | `MenuItem` (`201`) |
| `PUT` | `/api/menus/:id` | Edit data menu | `{ name, price, categoryId, unit, isAvailable }` | `MenuItem` |
| `PATCH` | `/api/menus/:id/availability` | Toggle ketersediaan menu | `{ isAvailable }` | `MenuItem` |
| `DELETE` | `/api/menus/:id` | Hapus menu | - | `{ message }` |
| `GET` | `/api/categories` | Ambil daftar kategori | - | `Category[]` |
| `POST` | `/api/categories` | Tambah kategori | `{ name }` | `Category` (`201`) |
| `PUT` | `/api/categories/:id` | Edit kategori | `{ name }` | `Category` |
| `DELETE` | `/api/categories/:id` | Hapus kategori | - | `{ message }` |

---

## 4. Owner Summary (`OwnerSummaryView`)
| Method | Endpoint | Deskripsi | Request Body / Query | Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/owner/summary` | Statistik omzet, proporsi, tren, & insight | Query: `?period=today\|7d\|30d\|all` | `{ stats, trend, proportion, insights }` |

---

## 5. Receipt Settings (`ReceiptSettingsView`)
| Method | Endpoint | Deskripsi | Request Body / Query | Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/receipt-settings` | Ambil konfigurasi struk thermal (`58mm`/`80mm`) | - | `PrinterConfig` |
| `PUT` | `/api/receipt-settings` | Simpan konfigurasi & urutan blok struk | `PrinterConfig` | `PrinterConfig` |
