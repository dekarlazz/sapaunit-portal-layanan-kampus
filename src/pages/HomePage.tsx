import {
  ArrowRight,
  BadgeHelp,
  ChevronRight,
  Clock3,
  FileText,
  GraduationCap,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AnnouncementCard from '../components/AnnouncementCard'
import AnnouncementDialog from '../components/AnnouncementDialog'
import { agendaItems, serviceItems } from '../data'
import { formatDate } from '../lib/storage'
import type { Announcement } from '../types'

const serviceIcons = [BadgeHelp, FileText, GraduationCap, ShieldCheck]
const popularSearches = ['Beasiswa', 'Konsultasi', 'Relawan', 'Surat']

interface Props {
  announcements: Announcement[]
}

export default function HomePage({ announcements }: Props) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Announcement | null>(null)
  const latest = announcements
    .filter((item) => item.status === 'published')
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4)

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const keyword = query.trim()
    navigate(keyword ? `/pengumuman?q=${encodeURIComponent(keyword)}` : '/pengumuman')
  }

  return (
    <>
      <section className="border-b border-slate-200 bg-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-sm font-bold text-navy-800">
              <span className="h-[3px] w-8 bg-signal" aria-hidden="true" />
              Unit Layanan Mahasiswa
            </p>
            <h1 className="mt-4 text-[2.55rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-navy-950 sm:text-5xl lg:text-[3.4rem]">
              Apa yang ingin kamu urus <span className="sapa-underline">hari ini?</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Semua layanan administrasi dan informasi kampus dalam satu tempat — cepat, jelas,
              dan mudah diakses.
            </p>

            <form onSubmit={handleSearch} className="mt-7 flex max-w-2xl" role="search">
              <label className="relative min-w-0 flex-1">
                <span className="sr-only">Cari layanan atau pengumuman</span>
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  type="search"
                  placeholder="Cari layanan atau pengumuman"
                  className="h-14 w-full rounded-l-md border border-r-0 border-slate-300 bg-white pl-12 pr-3 text-base font-medium outline-none transition placeholder:text-slate-400 focus:border-navy-800 focus:ring-4 focus:ring-navy-100"
                />
              </label>
              <button
                type="submit"
                className="inline-flex h-14 shrink-0 items-center gap-2 rounded-r-md bg-navy-900 px-5 font-bold text-white transition hover:bg-navy-800 sm:px-7"
              >
                Cari
                <Search className="hidden size-4 sm:block" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold text-slate-500">Sering dicari:</span>
              {popularSearches.map((term) => (
                <Link
                  key={term}
                  to={`/pengumuman?q=${encodeURIComponent(term)}`}
                  className="rounded-full border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-700 transition hover:border-navy-800 hover:text-navy-950"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>

          <aside className="border-t-4 border-navy-900 bg-white p-5 lg:mt-2" aria-label="Jam dan lokasi layanan">
            <p className="flex items-center gap-2 font-extrabold text-navy-950">
              <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Meja layanan
            </p>
            <dl className="mt-4 space-y-4 text-sm">
              <div className="flex gap-3">
                <Clock3 className="mt-0.5 size-5 shrink-0 text-navy-800" aria-hidden="true" />
                <div>
                  <dt className="font-bold text-slate-500">Jam buka</dt>
                  <dd className="mt-0.5 font-bold text-slate-800">Senin–Jumat · 08.30–15.00 WIB</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-navy-800" aria-hidden="true" />
                <div>
                  <dt className="font-bold text-slate-500">Lokasi</dt>
                  <dd className="mt-0.5 font-bold text-slate-800">
                    Gedung Layanan Mahasiswa, Lantai 1
                  </dd>
                </div>
              </div>
            </dl>
            <p className="mt-5 border-t border-slate-200 pt-4 text-sm leading-6 text-slate-600">
              Bawa kartu tanda mahasiswa dan berkas terkait agar proses layanan lebih cepat.
            </p>
          </aside>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:px-8 lg:py-16">
        <div className="min-w-0">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-navy-800">
                Mulai dari sini
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
                Layanan yang sering digunakan
              </h2>
            </div>
            <Link
              to="/layanan"
              className="hidden shrink-0 items-center gap-1.5 text-sm font-bold text-navy-800 hover:underline sm:inline-flex"
            >
              Semua layanan
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid border-t border-slate-200 md:grid-cols-2">
            {serviceItems.map((service, index) => {
              const Icon = serviceIcons[index]
              return (
                <Link
                  key={service.id}
                  to="/layanan"
                  className="group flex min-h-28 gap-4 border-b border-slate-200 py-5 pr-2 transition hover:bg-navy-50/60 md:odd:border-r md:odd:pr-6 md:even:pl-6"
                >
                  <Icon className="mt-1 size-6 shrink-0 text-navy-800" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-navy-950 group-hover:underline">
                      {service.title}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-slate-600">
                      {service.description}
                    </span>
                  </span>
                  <ChevronRight
                    className="mt-1 size-5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-navy-900"
                    aria-hidden="true"
                  />
                </Link>
              )
            })}
          </div>

          <div className="mt-14 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-navy-800">
                Informasi unit
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
                Pengumuman terbaru
              </h2>
            </div>
            <Link
              to="/pengumuman"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-navy-800 hover:underline"
            >
              Lihat semua
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-4 border-t border-slate-200">
            {latest.map((announcement) => (
              <AnnouncementCard
                key={announcement.id}
                announcement={announcement}
                onOpen={setSelected}
              />
            ))}
          </div>
        </div>

        <aside className="space-y-10">
          <section aria-labelledby="agenda-heading">
            <h2 id="agenda-heading" className="text-xl font-extrabold tracking-tight text-navy-950">
              Agenda terdekat
            </h2>
            <div className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
              {agendaItems.map((agenda) => (
                <article key={agenda.id} className="py-4">
                  <p className="text-sm font-extrabold text-navy-800">{formatDate(agenda.date)}</p>
                  <h3 className="mt-1 font-bold leading-snug text-navy-950">{agenda.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {agenda.time} · {agenda.location}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="bg-navy-50 p-5" aria-labelledby="help-heading">
            <h2 id="help-heading" className="font-extrabold text-navy-950">
              Belum menemukan yang dicari?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Lihat formulir, dokumen contoh, dan pertanyaan yang sering diajukan mahasiswa.
            </p>
            <Link
              to="/layanan"
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-navy-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
            >
              Buka layanan &amp; unduhan
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </section>
        </aside>
      </section>

      <AnnouncementDialog announcement={selected} onClose={() => setSelected(null)} />
    </>
  )
}
