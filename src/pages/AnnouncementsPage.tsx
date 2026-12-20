import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import AnnouncementCard from '../components/AnnouncementCard'
import AnnouncementDialog from '../components/AnnouncementDialog'
import { categories } from '../data'
import type { Announcement } from '../types'

interface Props {
  announcements: Announcement[]
}

export default function AnnouncementsPage({ announcements }: Props) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '')
  const [category, setCategory] = useState<(typeof categories)[number]>('Semua')
  const [selected, setSelected] = useState<Announcement | null>(null)

  const filtered = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase('id-ID')
    return announcements
      .filter((item) => item.status === 'published')
      .filter((item) => category === 'Semua' || item.category === category)
      .filter((item) => {
        if (!keyword) return true
        return `${item.title} ${item.summary} ${item.body}`
          .toLocaleLowerCase('id-ID')
          .includes(keyword)
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [announcements, category, query])

  function updateQuery(value: string) {
    setQuery(value)
    setSearchParams(value.trim() ? { q: value } : {}, { replace: true })
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="grid gap-7 border-b-2 border-navy-950 pb-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold text-navy-800">
            <span className="h-[3px] w-8 bg-signal" aria-hidden="true" />
            Informasi unit
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-navy-950 sm:text-5xl">
            Pengumuman
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Informasi akademik, beasiswa, kegiatan, dan layanan mahasiswa.
          </p>
        </div>
        <label className="relative block">
          <span className="sr-only">Cari pengumuman</span>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            type="search"
            placeholder="Cari pengumuman…"
            className="h-13 w-full rounded-md border border-slate-300 bg-white py-3 pl-12 pr-4 text-base font-medium outline-none transition placeholder:text-slate-400 focus:border-navy-800 focus:ring-4 focus:ring-navy-100"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-b border-slate-200">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={`border-b-[3px] py-3.5 text-sm font-bold transition ${
              category === item
                ? 'border-signal text-navy-950'
                : 'border-transparent text-slate-500 hover:text-navy-950'
            }`}
          >
            {item}
          </button>
        ))}
        <p className="ml-auto py-3 text-sm font-semibold text-slate-500" aria-live="polite">
          {filtered.length} pengumuman
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="mx-auto max-w-4xl">
          {filtered.map((announcement) => (
            <AnnouncementCard
              key={announcement.id}
              announcement={announcement}
              onOpen={setSelected}
            />
          ))}
        </div>
      ) : (
        <div className="mx-auto max-w-xl py-20 text-center">
          <h2 className="text-xl font-extrabold text-navy-950">Tidak ada pengumuman yang cocok</h2>
          <p className="mt-2 leading-7 text-slate-600">
            Coba kata kunci lain atau tampilkan kembali semua kategori.
          </p>
          <button
            type="button"
            onClick={() => {
              updateQuery('')
              setCategory('Semua')
            }}
            className="mt-5 rounded-md bg-navy-900 px-5 py-2.5 font-bold text-white transition hover:bg-navy-800"
          >
            Atur ulang pencarian
          </button>
        </div>
      )}

      <AnnouncementDialog announcement={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
