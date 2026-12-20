# SapaUnit — Portal Informasi & Layanan Unit Kampus

SapaUnit adalah aplikasi web demo untuk portal informasi dan layanan unit kampus. Mahasiswa dapat mencari pengumuman, melihat agenda, menemukan layanan, mengunduh dokumen contoh, dan membaca FAQ dalam satu tempat. Pengelola unit dapat masuk ke dashboard admin terpisah untuk menambah, mengubah, menerbitkan, atau menghapus pengumuman.

![Beranda SapaUnit](assets/screenshots/beranda.png)

> Unit, nama kegiatan, jadwal, dan seluruh data pada proyek ini bersifat fiktif. SapaUnit adalah demo mandiri, bukan website resmi kampus, dan tidak terafiliasi dengan institusi mana pun.

## Demo

Demo langsung: https://sapaunit-portal-layanan-kampus.vercel.app/

### Akun Admin Demo

Dashboard admin dapat dibuka melalui tombol **Masuk Admin** atau route `/admin`.

```text
Nama pengguna: admin
Kata sandi: sapaunit123
```

Kredensial tersebut hanya untuk mencoba demo portofolio. Login diperiksa di frontend dan sesi disimpan di `sessionStorage`, sehingga pola ini tidak aman untuk aplikasi sungguhan.

## Tampilan Aplikasi

| Pengumuman | Layanan & Unduhan |
| --- | --- |
| ![Halaman pengumuman dengan pencarian dan filter kategori](assets/screenshots/pengumuman.png) | ![Halaman layanan, dokumen unduhan, dan FAQ](assets/screenshots/layanan.png) |

| Dashboard Admin | Tampilan Seluler |
| --- | --- |
| ![Dashboard admin untuk mengelola pengumuman](assets/screenshots/dashboard-admin.png) | ![Beranda SapaUnit pada layar seluler](assets/screenshots/beranda-mobile.png) |

## Fitur

### Portal Publik

- Beranda berbasis kebutuhan pengguna dengan pencarian utama dan kata kunci populer
- Pencarian Beranda yang terhubung langsung ke halaman Pengumuman
- Layanan yang sering digunakan, agenda terdekat, jam layanan, dan pengumuman terbaru
- Halaman Pengumuman dengan pencarian, filter kategori, detail pengumuman, dan keadaan kosong
- Halaman Layanan & Unduhan dengan daftar layanan, dokumen contoh yang dapat diunduh, dan FAQ akordeon
- Tampilan responsif untuk desktop dan ponsel
- Navigasi bawah khusus ponsel untuk Beranda, Pengumuman, Layanan, dan Admin

### Dashboard Admin

- Halaman login dan layout dashboard yang terpisah dari portal publik
- Tambah, ubah, dan hapus pengumuman
- Status publikasi **Draf** dan **Terbit**
- Pengumuman draf tidak tampil di portal publik
- Pencarian dan penyaringan pengumuman di dashboard
- Perubahan tersimpan di `localStorage` browser
- Tombol reset untuk mengembalikan data demo ke keadaan awal
- Daftar pengumuman yang menyesuaikan layar ponsel tanpa tabel lebar

## Alur Demo yang Disarankan

1. Buka Beranda dan cari kata **beasiswa**.
2. Periksa hasil pencarian, lalu buka detail salah satu pengumuman.
3. Buka halaman **Layanan & Unduhan** untuk melihat layanan, dokumen contoh, dan FAQ.
4. Klik **Masuk Admin** dan masuk menggunakan akun demo.
5. Buat pengumuman baru dengan status **Draf**, lalu pastikan pengumuman tersebut belum tampil di portal publik.
6. Ubah statusnya menjadi **Terbit** dan periksa kembali halaman Pengumuman.
7. Gunakan tombol reset bila ingin mengembalikan seluruh data demo ke keadaan awal.

## Pendekatan Desain

SapaUnit menggunakan arah desain layanan publik yang fungsional: struktur halaman dimulai dari kebutuhan pengguna, pencarian dibuat menonjol, dan layanan serta pengumuman disajikan sebagai daftar yang mudah dipindai. Warna navy digunakan untuk struktur utama, kuning sebagai penanda aktif, dan ruang kosong dijaga agar informasi tidak terasa bertumpuk.

Di desktop, jam layanan dan agenda ditempatkan sebagai panel pendamping. Di ponsel, konten berubah menjadi satu kolom dengan area sentuh yang besar dan navigasi bawah agar layanan utama tetap mudah dijangkau.

## Teknologi

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- Plus Jakarta Sans

## Menjalankan Project

Pastikan Node.js dan npm sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan di terminal, biasanya `http://localhost:5173`.

Perintah lain:

```bash
npm run build
npm run lint
npm run preview
```

## Struktur Project

```text
assets/
└── screenshots/          # Screenshot aplikasi asli untuk README
public/
├── documents/            # Dokumen contoh yang dapat diunduh
└── favicon.svg
src/
├── components/           # Layout publik, layout admin, dan komponen pengumuman
├── lib/                  # Autentikasi demo dan penyimpanan data
├── pages/                # Beranda, Pengumuman, Layanan, Login, dan Admin
├── App.tsx               # Peta route aplikasi
├── data.ts               # Data contoh pengumuman, agenda, layanan, dan FAQ
├── index.css             # Tailwind dan design token
├── main.tsx              # Titik masuk aplikasi
└── types.ts              # Definisi tipe TypeScript
vercel.json               # Konfigurasi routing SPA untuk deployment Vercel
```

## Batasan Demo

Project ini merupakan MVP portofolio yang berfokus pada pengalaman portal publik dan pengelolaan konten pengumuman. Data hanya tersimpan di browser masing-masing pengunjung, sehingga perubahan admin tidak tersinkronisasi antarperangkat.

Agenda, layanan, dokumen, dan FAQ masih menggunakan data contoh. Belum ada backend, database terpusat, autentikasi sungguhan, unggah berkas, notifikasi, statistik pengunjung, atau pengelolaan banyak peran admin.

## Rencana Pengembangan

- Backend dan database untuk data yang tersinkronisasi
- Autentikasi admin dan pembagian peran yang aman
- Pengelolaan agenda, layanan, dokumen, dan FAQ dari dashboard
- Unggah gambar dan dokumen pengumuman
- Pratinjau pengumuman sebelum diterbitkan
- Riwayat perubahan konten dan statistik kunjungan
