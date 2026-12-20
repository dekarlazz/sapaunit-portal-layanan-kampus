import { CalendarDays, X } from 'lucide-react'
import { formatDate } from '../lib/storage'
import type { Announcement } from '../types'

interface Props {
  announcement: Announcement | null
  onClose: () => void
}

export default function AnnouncementDialog({ announcement, onClose }: Props) {
  if (!announcement) return null

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-navy-950/60 p-4"
      role="presentation"
      onMouseDown={onClose}
    >
      <article
        role="dialog"
        aria-modal="true"
        aria-labelledby="announcement-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border-t-4 border-signal bg-white p-6 shadow-xl sm:p-8"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-navy-800">
              {announcement.category}
            </p>
            <h2
              id="announcement-title"
              className="mt-2 text-2xl font-extrabold leading-tight text-navy-950"
            >
              {announcement.title}
            </h2>
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500">
              <CalendarDays className="size-4" aria-hidden="true" />
              {formatDate(announcement.date)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 shrink-0 place-items-center rounded-md bg-slate-100 text-slate-700 hover:bg-slate-200"
            aria-label="Tutup detail pengumuman"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="mt-6 space-y-4 leading-7 text-slate-700">
          {announcement.body.split('\n\n').map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  )
}
