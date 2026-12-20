import { ChevronRight } from 'lucide-react'
import type { Announcement } from '../types'

interface Props {
  announcement: Announcement
  onOpen: (announcement: Announcement) => void
}

export default function AnnouncementCard({ announcement, onOpen }: Props) {
  const date = new Date(`${announcement.date}T00:00:00`)
  const day = new Intl.DateTimeFormat('id-ID', { day: '2-digit' }).format(date)
  const monthYear = new Intl.DateTimeFormat('id-ID', {
    month: 'short',
    year: 'numeric',
  }).format(date)

  return (
    <article className="group border-b border-slate-200 last:border-b-0">
      <button
        type="button"
        onClick={() => onOpen(announcement)}
        className="grid w-full grid-cols-[3.75rem_1fr_auto] items-start gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-800 sm:grid-cols-[4.5rem_1fr_auto] sm:gap-5"
      >
        <span className="rounded-md bg-navy-50 px-2 py-2 text-center">
          <span className="block text-xl font-extrabold leading-none tabular-nums text-navy-950">
            {day}
          </span>
          <span className="mt-1 block text-[0.68rem] font-bold uppercase tracking-wide text-slate-500">
            {monthYear}
          </span>
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-2 text-[0.72rem] font-extrabold uppercase tracking-[0.12em] text-navy-800">
            <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
            {announcement.category}
          </span>
          <span className="mt-1.5 block text-base font-bold leading-snug text-navy-950 group-hover:underline sm:text-lg">
            {announcement.title}
          </span>
          <span className="mt-1 line-clamp-2 block text-sm leading-6 text-slate-600">
            {announcement.summary}
          </span>
        </span>
        <ChevronRight
          className="mt-2 size-5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-navy-900"
          aria-hidden="true"
        />
      </button>
    </article>
  )
}
