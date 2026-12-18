# Sistem desain: PO Sate Beringin

## Intent
- Siapa: keluarga/pegawai warung sate yang mencatat PO sambil melayani pembeli, pegang HP satu tangan, sering terburu-buru.
- Tugas: catat PO dalam < 1 menit, lihat apa yang harus disiapkan dan kapan, tahu siapa yang mencatat.
- Rasa: seperti buku nota warung. Hangat, rapi, tidak berisik. Bukan dashboard korporat.

## Domain
Nota, arang/bara, lontong daun pisang, bumbu kacang, tusuk bambu, kertas bungkus.
Warna dari dunia itu: kertas krem, arang, bara (aksen), daun pisang, kacang.
Elemen khas: tiket PO dengan jam ambil besar di kiri, garis sobekan putus-putus dan takik, seperti nota.
Default yang dihindari: kartu putih border abu, primary indigo, baris kartu statistik.

## Hierarki
Satu titik fokus per kartu: JAM ambil (28px bold). Lalu nama, isi pesanan, baru status bayar. Berat dan warna, bukan ukuran, yang membedakan.

## Token (lihat globals.css @theme)
- Surface: paper #f6efe3 (latar), card #fffbf3, sunk #efe6d6
- Teks: ink #2b2420, ink2 #5a4c40, ink3 #6f5f52 (>= 4.5:1 di paper)
- Aksen tunggal: ember #c4410a (hanya aksi utama, urgensi, galat)
- Status: leaf (lunas/selesai), amber (DP/peringatan), ember (belum bayar/urgent)
- Border: rgba ink 14% (halus), 28% untuk kontrol
- Spasi 4/8 px; radius kontrol 12, tiket 14, sheet 16; area sentuh >= 44px
- Angka: tabular-nums. Satu keluarga font sistem (cepat, tanpa unduhan).

## Pola
- Tab hari: Hari ini / Besok / Mendatang / Riwayat. Grup per hari + "Siapkan: SB .. SK .. L ..".
- Lembar (sheet) untuk formulir/detail: layar penuh di HP, kartu di layar lebar.
- Keadaan: default, hover, aktif (translate 1px), fokus (outline ember), nonaktif, memuat, kosong, galat.
- Galat di bawah field + ringkasan; field bermasalah ditandai aria-invalid.
