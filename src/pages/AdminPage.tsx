import {
  CheckCircle2,
  FilePenLine,
  Pencil,
  Plus,
  RotateCcw,
  Send,
  Trash2,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { formatDate } from '../lib/storage'
import type { Announcement, AnnouncementCategory, AnnouncementStatus } from '../types'

interface Props {
  announcements: Announcement[]
  onSave: (announcement: Announcement) => void
  onDelete: (id: string) => void
  onReset: () => void
}

interface FormState {
  id?: string
  title: string
  category: AnnouncementCategory
  date: string
  summary: string
  body: string
  status: AnnouncementStatus
}

const emptyForm: FormState = {
  title: '',
  category: 'Layanan',
  date: '2026-12-20',
  summary: '',
  body: '',
  status: 'draft',
}

const inputClass =
  'mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 font-medium outline-none transition focus:border-navy-800 focus:bg-white focus:ring-4 focus:ring-navy-100'

export default function AdminPage({ announcements, onSave, onDelete, onReset }: Props) {
  const [form, setForm] = useState<FormState | null>(null)
  const [notice, setNotice] = useState('')

  const sorted = useMemo(
    () => [...announcements].sort((a, b) => b.date.localeCompare(a.date)),
    [announcements],
  )
  const publishedCount = announcements.filter((item) => item.status === 'published').length
  const draftCount = announcements.length - publishedCount

  function showNotice(message: string) {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 3500)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form) return
    onSave({
      ...form,
      id: form.id ?? `pengumuman-${Date.now()}`,
      title: form.title.trim(),
      summary: form.summary.trim(),
      body: form.body.trim(),
    })
    showNotice(form.id ? 'Pengumuman berhasil diperbarui.' : 'Pengumuman baru berhasil disimpan.')
    setForm(null)
  }

  function handleDelete(announcement: Announcement) {
    const confirmed = window.confirm(
      `Hapus pengumuman “${announcement.title}”? Tindakan ini hanya memengaruhi data demo di browser Anda.`,
    )
    if (!confirmed) return
    onDelete(announcement.id)
    showNotice('Pengumuman berhasil dihapus.')
  }

  function handleReset() {
    const confirmed = window.confirm(
      'Kembalikan seluruh pengumuman ke data demo awal? Perubahan Anda di browser ini akan hilang.',
    )
    if (!confirmed) return
    onReset()
    setForm(null)
    showNotice('Data demo berhasil dikembalikan ke keadaan awal.')
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-12">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-navy-800">
            Dashboard admin
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-950">Pengumuman</h1>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Kelola pengumuman yang tampil di portal publik. Draf hanya terlihat di dashboard ini.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 font-extrabold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Reset data demo
          </button>
          <button
            type="button"
            onClick={() => setForm(emptyForm)}
            className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-4 py-2.5 font-extrabold text-white hover:bg-navy-800"
          >
            <Plus className="size-5" aria-hidden="true" />
            Pengumuman baru
          </button>
        </div>
      </div>

      {notice && (
        <p
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-emerald-100 px-4 py-3 font-bold text-emerald-800"
          role="status"
        >
          <CheckCircle2 className="size-5" aria-hidden="true" />
          {notice}
        </p>
      )}

      <div className="mt-8 grid border-y border-slate-200 bg-white sm:grid-cols-3">
        {[
          { label: 'Total pengumuman', value: announcements.length, icon: FilePenLine },
          { label: 'Sudah terbit', value: publishedCount, icon: Send },
          { label: 'Masih draf', value: draftCount, icon: Pencil },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <article
              key={stat.label}
              className="border-b border-slate-200 p-5 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
            >
              <Icon className="size-6 text-navy-800" aria-hidden="true" />
              <p className="mt-4 text-3xl font-extrabold tracking-tight text-navy-950">{stat.value}</p>
              <p className="mt-1 font-bold text-slate-500">{stat.label}</p>
            </article>
          )
        })}
      </div>

      {form && (
        <form
          onSubmit={handleSubmit}
          className="mt-8 border border-slate-200 border-t-4 border-t-signal bg-white p-5 sm:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-navy-950">
                {form.id ? 'Ubah pengumuman' : 'Pengumuman baru'}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Pengumuman berstatus draf tidak tampil pada halaman publik.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setForm(null)}
              className="grid size-10 place-items-center rounded-md bg-slate-100 text-slate-700 hover:bg-slate-200"
              aria-label="Tutup formulir pengumuman"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <label className="font-bold text-slate-700 md:col-span-2">
              Judul
              <input
                required
                minLength={8}
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                className={inputClass}
                placeholder="Contoh: Jadwal layanan selama libur semester"
              />
            </label>
            <label className="font-bold text-slate-700">
              Kategori
              <select
                value={form.category}
                onChange={(event) =>
                  setForm({ ...form, category: event.target.value as AnnouncementCategory })
                }
                className={inputClass}
              >
                <option>Akademik</option>
                <option>Beasiswa</option>
                <option>Kegiatan</option>
                <option>Layanan</option>
              </select>
            </label>
            <label className="font-bold text-slate-700">
              Tanggal
              <input
                required
                type="date"
                value={form.date}
                onChange={(event) => setForm({ ...form, date: event.target.value })}
                className={inputClass}
              />
            </label>
            <label className="font-bold text-slate-700 md:col-span-2">
              Ringkasan
              <textarea
                required
                minLength={20}
                rows={3}
                value={form.summary}
                onChange={(event) => setForm({ ...form, summary: event.target.value })}
                className={inputClass}
                placeholder="Ringkasan singkat yang tampil pada kartu pengumuman"
              />
            </label>
            <label className="font-bold text-slate-700 md:col-span-2">
              Isi pengumuman
              <textarea
                required
                minLength={40}
                rows={7}
                value={form.body}
                onChange={(event) => setForm({ ...form, body: event.target.value })}
                className={inputClass}
                placeholder="Tulis isi lengkap pengumuman. Pisahkan paragraf dengan baris kosong."
              />
            </label>
            <fieldset className="md:col-span-2">
              <legend className="font-bold text-slate-700">Status publikasi</legend>
              <div className="mt-3 flex flex-wrap gap-3">
                {[
                  { value: 'draft', label: 'Simpan sebagai draf' },
                  { value: 'published', label: 'Terbitkan' },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-full px-4 py-2.5 text-sm font-extrabold ring-1 transition ${
                      form.status === option.value
                        ? 'bg-navy-900 text-white ring-navy-900'
                        : 'bg-white text-slate-600 ring-slate-300 hover:ring-navy-800'
                    }`}
                  >
                    <input
                      type="radio"
                      name="status"
                      value={option.value}
                      checked={form.status === option.value}
                      onChange={() =>
                        setForm({ ...form, status: option.value as AnnouncementStatus })
                      }
                      className="sr-only"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-md bg-navy-900 px-5 py-2.5 text-white hover:bg-navy-800 font-bold"
            >
              Simpan pengumuman
            </button>
            <button
              type="button"
              onClick={() => setForm(null)}
              className="rounded-md border border-slate-300 px-5 py-2.5 font-extrabold text-slate-700 hover:bg-slate-50"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      <div className="mt-8 border border-slate-200 bg-white">
        <div className="hidden overflow-x-auto md:block">
          <table className="min-w-[760px] w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4">Pengumuman</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sorted.map((announcement) => (
                <tr key={announcement.id} className="align-top">
                  <td className="max-w-md px-6 py-5">
                    <p className="font-extrabold text-navy-950">{announcement.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-500">
                      {announcement.summary}
                    </p>
                  </td>
                  <td className="px-6 py-5 font-semibold text-slate-600">
                    {announcement.category}
                  </td>
                  <td className="whitespace-nowrap px-6 py-5 font-semibold text-slate-600">
                    {formatDate(announcement.date)}
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                        announcement.status === 'published'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {announcement.status === 'published' ? 'Terbit' : 'Draf'}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setForm({ ...announcement })}
                        className="inline-flex items-center gap-1.5 rounded-md bg-navy-50 px-3 py-2 text-sm font-extrabold text-navy-900 hover:bg-navy-100"
                      >
                        <Pencil className="size-4" aria-hidden="true" />
                        Ubah
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(announcement)}
                        className="inline-flex items-center gap-1.5 rounded-md bg-red-50 px-3 py-2 text-sm font-extrabold text-red-700 hover:bg-red-100"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-slate-200 md:hidden">
          {sorted.map((announcement) => (
            <article key={announcement.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-navy-800">
                  {announcement.category}
                </p>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-extrabold ${
                    announcement.status === 'published'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {announcement.status === 'published' ? 'Terbit' : 'Draf'}
                </span>
              </div>
              <h2 className="mt-2 font-extrabold leading-snug text-navy-950">
                {announcement.title}
              </h2>
              <p className="mt-1 text-sm font-semibold text-slate-500">
                {formatDate(announcement.date)}
              </p>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                {announcement.summary}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setForm({ ...announcement })}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-navy-50 px-3 py-2 text-sm font-extrabold text-navy-900"
                >
                  <Pencil className="size-4" aria-hidden="true" />
                  Ubah
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(announcement)}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-red-50 px-3 py-2 text-sm font-extrabold text-red-700"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
        {sorted.length === 0 && (
          <p className="px-6 py-14 text-center font-semibold text-slate-500">
            Belum ada pengumuman. Tambahkan pengumuman pertama melalui tombol di atas.
          </p>
        )}
      </div>
    </section>
  )
}
