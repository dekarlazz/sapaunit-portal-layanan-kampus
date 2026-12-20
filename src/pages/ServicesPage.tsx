import {
  BadgeHelp,
  ChevronDown,
  Clock3,
  Download,
  FileText,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from 'lucide-react'
import { documentItems, faqItems, serviceItems } from '../data'

const serviceIcons = [BadgeHelp, FileText, GraduationCap, ShieldCheck]

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b-2 border-navy-950 pb-8">
        <p className="flex items-center gap-2 text-sm font-bold text-navy-800">
          <span className="h-[3px] w-8 bg-signal" aria-hidden="true" />
          Meja layanan mahasiswa
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-navy-950 sm:text-5xl">
          Layanan &amp; Unduhan
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          Layanan yang tersedia di unit, formulir contoh, dan jawaban atas pertanyaan yang sering
          diajukan.
        </p>
      </div>

      <div className="grid gap-12 pt-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <div className="min-w-0">
          <h2 className="text-2xl font-extrabold tracking-tight text-navy-950">
            Layanan yang tersedia
          </h2>
          <div className="mt-5 grid border-t border-slate-200 md:grid-cols-2">
            {serviceItems.map((service, index) => {
              const Icon = serviceIcons[index]
              return (
                <article
                  key={service.id}
                  className="flex gap-4 border-b border-slate-200 py-6 pr-2 md:odd:border-r md:odd:pr-6 md:even:pl-6"
                >
                  <Icon className="mt-1 size-6 shrink-0 text-navy-800" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-navy-950">{service.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{service.description}</p>
                    <p className="mt-2 text-xs font-bold text-slate-500">{service.hours}</p>
                  </div>
                </article>
              )
            })}
          </div>

          <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-navy-950">
            Dokumen unduhan
          </h2>
          <p className="mt-2 text-sm text-slate-500">Berkas berikut adalah dokumen contoh.</p>
          <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {documentItems.map((document) => (
              <article key={document.id} className="flex items-center gap-4 py-5">
                <FileText className="hidden size-6 shrink-0 text-navy-800 sm:block" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold leading-snug text-navy-950">{document.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{document.description}</p>
                  <p className="mt-1 text-xs font-bold text-slate-400">{document.size}</p>
                </div>
                <a
                  href={`/documents/${document.fileName}`}
                  download
                  className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md border border-slate-300 px-3.5 py-2 text-sm font-bold text-navy-900 transition hover:border-navy-900 hover:bg-navy-50"
                  aria-label={`Unduh ${document.title}`}
                >
                  <Download className="size-4" aria-hidden="true" />
                  Unduh
                </a>
              </article>
            ))}
          </div>

          <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-navy-950">
            Pertanyaan umum
          </h2>
          <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {faqItems.map((faq) => (
              <details key={faq.id} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold text-navy-950 marker:hidden">
                  {faq.question}
                  <ChevronDown
                    className="size-5 shrink-0 text-slate-400 transition group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-5 leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <aside className="space-y-8">
          <section className="border-t-4 border-navy-900 bg-paper p-5" aria-labelledby="service-hours">
            <h2 id="service-hours" className="flex items-center gap-2 font-extrabold text-navy-950">
              <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Jam layanan
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
                <dt className="font-semibold text-slate-600">Senin–Jumat</dt>
                <dd className="font-bold tabular-nums text-slate-800">08.30–15.00</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="font-semibold text-slate-600">Sabtu–Minggu</dt>
                <dd className="font-bold text-slate-500">Tutup</dd>
              </div>
            </dl>
            <p className="mt-4 flex gap-2 text-sm leading-6 text-slate-600">
              <MapPin className="mt-0.5 size-4 shrink-0 text-navy-800" aria-hidden="true" />
              Gedung Layanan Mahasiswa, Lantai 1
            </p>
          </section>

          <section aria-labelledby="before-visit">
            <h2 id="before-visit" className="text-lg font-extrabold text-navy-950">
              Sebelum datang
            </h2>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
              <li className="flex gap-3">
                <Clock3 className="mt-0.5 size-4 shrink-0 text-navy-800" aria-hidden="true" />
                Datang pada jam layanan dan ambil nomor antrean.
              </li>
              <li className="flex gap-3">
                <FileText className="mt-0.5 size-4 shrink-0 text-navy-800" aria-hidden="true" />
                Bawa kartu tanda mahasiswa dan berkas terkait.
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </section>
  )
}
