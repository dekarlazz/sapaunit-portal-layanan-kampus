import type {
  AgendaItem,
  Announcement,
  DocumentItem,
  FaqItem,
  ServiceItem,
} from './types'

export const categories = ['Semua', 'Akademik', 'Beasiswa', 'Kegiatan', 'Layanan'] as const

export const initialAnnouncements: Announcement[] = [
  {
    id: 'pengumuman-1',
    title: 'Pendaftaran Relawan Layanan Mahasiswa Dibuka',
    category: 'Kegiatan',
    date: '2026-12-18',
    summary:
      'Unit Layanan Mahasiswa membuka kesempatan bagi mahasiswa yang ingin membantu pengelolaan informasi dan pendampingan layanan kampus.',
    body: 'Program relawan ini ditujukan bagi mahasiswa aktif yang tertarik pada pelayanan publik, pengelolaan informasi, dan kerja tim. Relawan akan membantu menyusun pengumuman, mendokumentasikan kegiatan, serta mendampingi mahasiswa yang datang ke meja layanan.\n\nPendaftaran dibuka hingga 28 Desember 2026. Calon relawan cukup mengisi formulir pendaftaran dan melampirkan kartu tanda mahasiswa. Informasi seleksi akan diumumkan melalui portal ini.',
    status: 'published',
  },
  {
    id: 'pengumuman-2',
    title: 'Jadwal Konsultasi Akademik Akhir Semester',
    category: 'Akademik',
    date: '2026-12-17',
    summary:
      'Konsultasi akademik tersedia setiap hari kerja pukul 09.00–15.00 WIB dengan sistem antrean di meja layanan.',
    body: 'Mahasiswa dapat berkonsultasi mengenai rencana studi, kendala administrasi akademik, dan pengarahan ke unit terkait. Agar prosesnya lancar, siapkan kartu tanda mahasiswa dan ringkasan kebutuhan konsultasi sebelum datang.\n\nLayanan konsultasi tidak memerlukan pendaftaran daring. Nomor antrean diambil langsung di meja layanan.',
    status: 'published',
  },
  {
    id: 'pengumuman-3',
    title: 'Pengumpulan Berkas Beasiswa Prestasi Semester Genap',
    category: 'Beasiswa',
    date: '2026-12-15',
    summary:
      'Berkas beasiswa prestasi dapat dikumpulkan melalui meja layanan paling lambat 10 Januari 2027.',
    body: 'Mahasiswa yang mengajukan beasiswa prestasi diminta menyiapkan formulir pengajuan, transkrip terakhir, kartu tanda mahasiswa, dan dokumen pendukung prestasi. Seluruh berkas dimasukkan ke dalam satu map dan diberi label nama serta nomor induk mahasiswa.\n\nPetugas akan memeriksa kelengkapan berkas saat penyerahan. Berkas yang belum lengkap dapat dilengkapi sebelum batas akhir pengumpulan.',
    status: 'published',
  },
  {
    id: 'pengumuman-4',
    title: 'Perubahan Jam Layanan Selama Libur Semester',
    category: 'Layanan',
    date: '2026-12-12',
    summary:
      'Selama libur semester, meja layanan buka pukul 08.30–14.30 WIB pada hari kerja.',
    body: 'Penyesuaian jam layanan berlaku mulai 22 Desember 2026 sampai 2 Januari 2027. Pengajuan dokumen tetap dapat dilakukan pada jam tersebut, sedangkan layanan konsultasi dibatasi hingga pukul 14.00 WIB.\n\nMahasiswa disarankan datang lebih awal apabila membutuhkan verifikasi dokumen.',
    status: 'published',
  },
  {
    id: 'pengumuman-5',
    title: 'Kelas Literasi Digital untuk Mahasiswa Baru',
    category: 'Kegiatan',
    date: '2026-12-10',
    summary:
      'Kelas singkat mengenai keamanan akun, pengelolaan berkas, dan etika komunikasi digital akan diadakan pada awal Januari.',
    body: 'Kelas literasi digital membantu mahasiswa baru memahami cara melindungi akun kampus, menata berkas perkuliahan, dan berkomunikasi secara profesional melalui media digital.\n\nPeserta dibatasi untuk menjaga sesi praktik tetap efektif. Tautan pendaftaran akan dibagikan melalui pengumuman berikutnya.',
    status: 'published',
  },
  {
    id: 'pengumuman-6',
    title: 'Rencana Pembukaan Meja Bantuan Akun Terpadu',
    category: 'Layanan',
    date: '2026-12-20',
    summary:
      'Draf pengumuman mengenai meja bantuan akun yang masih menunggu persetujuan pengelola unit.',
    body: 'Pengumuman ini masih berupa draf dan belum tampil untuk publik. Isinya akan diperbarui setelah jadwal dan prosedur layanan disetujui.',
    status: 'draft',
  },
]

export const agendaItems: AgendaItem[] = [
  {
    id: 'agenda-1',
    title: 'Sosialisasi Layanan Mahasiswa',
    date: '2026-12-22',
    time: '09.00–11.00 WIB',
    location: 'Aula Serbaguna',
  },
  {
    id: 'agenda-2',
    title: 'Kelas Literasi Digital',
    date: '2027-01-06',
    time: '13.00–15.00 WIB',
    location: 'Ruang Pelatihan 2',
  },
  {
    id: 'agenda-3',
    title: 'Forum Tanya Jawab Beasiswa',
    date: '2027-01-08',
    time: '10.00–12.00 WIB',
    location: 'Ruang Seminar',
  },
]

export const serviceItems: ServiceItem[] = [
  {
    id: 'layanan-1',
    title: 'Konsultasi Mahasiswa',
    description:
      'Pendampingan awal untuk kebutuhan akademik, administrasi, dan pengarahan ke unit terkait.',
    hours: 'Senin–Jumat, 09.00–15.00 WIB',
  },
  {
    id: 'layanan-2',
    title: 'Pengajuan Surat',
    description:
      'Penerimaan dan pemeriksaan awal formulir pengajuan surat keterangan mahasiswa.',
    hours: 'Senin–Jumat, 08.30–14.30 WIB',
  },
  {
    id: 'layanan-3',
    title: 'Informasi Beasiswa',
    description:
      'Informasi jadwal, persyaratan, dan kelengkapan berkas program beasiswa yang sedang dibuka.',
    hours: 'Senin–Jumat, 09.00–15.00 WIB',
  },
  {
    id: 'layanan-4',
    title: 'Bantuan Akun',
    description:
      'Panduan awal apabila mahasiswa mengalami kendala masuk ke layanan digital kampus.',
    hours: 'Senin–Jumat, 08.30–14.30 WIB',
  },
]

export const documentItems: DocumentItem[] = [
  {
    id: 'dokumen-1',
    title: 'Formulir Pengajuan Surat Keterangan',
    description: 'Formulir contoh untuk pengajuan surat keterangan mahasiswa aktif.',
    fileName: 'formulir-surat-keterangan.txt',
    size: 'TXT contoh',
  },
  {
    id: 'dokumen-2',
    title: 'Panduan Pengumpulan Berkas Beasiswa',
    description: 'Daftar kelengkapan dan urutan penyusunan berkas beasiswa.',
    fileName: 'panduan-berkas-beasiswa.txt',
    size: 'TXT contoh',
  },
  {
    id: 'dokumen-3',
    title: 'Formulir Pendaftaran Relawan',
    description: 'Formulir contoh pendaftaran relawan Unit Layanan Mahasiswa.',
    fileName: 'formulir-relawan.txt',
    size: 'TXT contoh',
  },
  {
    id: 'dokumen-4',
    title: 'Panduan Keamanan Akun Mahasiswa',
    description: 'Langkah dasar melindungi kata sandi dan akun layanan kampus.',
    fileName: 'panduan-keamanan-akun.txt',
    size: 'TXT contoh',
  },
]

export const faqItems: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah saya harus mendaftar sebelum datang ke meja layanan?',
    answer:
      'Tidak. Untuk konsultasi dan pengajuan dokumen, Anda dapat langsung datang pada jam layanan dan mengambil nomor antrean.',
  },
  {
    id: 'faq-2',
    question: 'Dokumen apa yang perlu dibawa saat mengajukan surat?',
    answer:
      'Bawa kartu tanda mahasiswa dan formulir pengajuan yang sudah diisi. Petugas akan memeriksa kelengkapan sebelum berkas diproses.',
  },
  {
    id: 'faq-3',
    question: 'Di mana saya dapat melihat jadwal beasiswa terbaru?',
    answer:
      'Jadwal dan persyaratan beasiswa diumumkan pada halaman Pengumuman dengan kategori Beasiswa.',
  },
  {
    id: 'faq-4',
    question: 'Apakah portal ini website resmi kampus?',
    answer:
      'Tidak. SapaUnit adalah proyek demo mandiri dengan unit dan data fiktif untuk menunjukkan konsep portal informasi dan layanan unit kampus.',
  },
]
