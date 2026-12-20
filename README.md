# SapaUnit — Portal Informasi & Layanan Unit Kampus

SapaUnit adalah proyek demo mandiri yang membayangkan portal informasi untuk sebuah unit layanan mahasiswa. Pengunjung dapat menemukan pengumuman, agenda, layanan, dokumen unduhan, dan FAQ dalam satu tempat, sedangkan pengelola unit dapat mengatur publikasi pengumuman melalui panel admin sederhana.

> Unit, nama kegiatan, jadwal, dan seluruh data pada proyek ini bersifat fiktif. SapaUnit bukan website resmi kampus dan tidak terafiliasi dengan institusi mana pun.

## Demo

Tautan demo akan ditambahkan setelah deployment ke Vercel.

### Akun admin demo

Dashboard admin terpisah dari portal publik dan dapat dibuka melalui tombol **Masuk Admin** atau route `/admin`.

```text
Nama pengguna: admin
Kata sandi: sapaunit123
```

Kredensial ini hanya untuk mencoba demo portofolio. Login diperiksa di frontend dan sesi disimpan di `sessionStorage`, sehingga pola ini tidak aman untuk aplikasi sungguhan.

## Fitur

- Beranda berisi layanan cepat, agenda terdekat, dan pengumuman terbaru.
- Halaman pengumuman dengan pencarian, filter kategori, detail, dan keadaan kosong.
- Halaman layanan, dokumen unduhan contoh, dan FAQ akordeon.
- Dashboard admin terpisah dengan halaman login untuk menambah, mengubah, dan menghapus pengumuman.
- Status publikasi draf dan terbit; draf tidak tampil di halaman publik.
- Perubahan admin tersimpan di `localStorage` browser.
- Tombol reset untuk mengembalikan data demo ke keadaan awal.
- Tampilan responsif untuk desktop dan ponsel.

## Teknologi

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Perintah pemeriksaan:

```bash
npm run build
npm run lint
```

## Batasan demo

Versi ini sengaja dibuat sebagai MVP portofolio. Login admin hanya simulasi frontend, data hanya tersimpan di browser masing-masing pengunjung, dan agenda, layanan, dokumen, serta FAQ masih memakai data contoh. Tidak ada backend, unggah berkas, notifikasi, atau pengelolaan banyak peran admin.

## Rencana pengembangan

- Autentikasi admin dan pembagian peran.
- Backend serta database untuk data yang tersinkronisasi.
- Pengelolaan agenda, layanan, dokumen, dan FAQ dari panel admin.
- Unggah dokumen dan gambar pengumuman.
- Statistik konten dan riwayat perubahan.