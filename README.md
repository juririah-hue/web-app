# RuangSehat — Dashboard Klinik

Dashboard front-end sederhana untuk ringkasan kunjungan dan input data pasien. Dibuat dengan HTML, CSS, dan JavaScript murni tanpa proses build atau dependensi tambahan.

## Menjalankan

Buka `index.html` di browser, atau jalankan server statis dari direktori ini, misalnya:

```sh
python3 -m http.server 8000
```

Kemudian kunjungi `http://localhost:8000`.

## Fitur

- Ringkasan kunjungan dan daftar pasien.
- Pencarian berdasarkan nama atau nomor pasien, serta filter status.
- Formulir tambah pasien yang dibangun dan ditangani dengan manipulasi DOM JavaScript.
- Tampilan responsif untuk desktop dan perangkat mobile.
- Detail pasien ditampilkan dalam dialog.

## Catatan privasi

Data pasien bawaan hanyalah data demonstrasi. Data yang ditambahkan hanya berada di memori halaman dan akan hilang saat halaman dimuat ulang. Jangan memasukkan informasi pasien nyata; aplikasi ini belum memiliki autentikasi, penyimpanan aman, atau backend.
