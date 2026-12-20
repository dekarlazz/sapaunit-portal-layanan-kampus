import { Download, Home, Megaphone, ShieldCheck, UserRound } from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Beranda' },
  { to: '/pengumuman', label: 'Pengumuman' },
  { to: '/layanan', label: 'Layanan & Unduhan' },
]

const mobileNavItems = [
  { to: '/', label: 'Beranda', icon: Home },
  { to: '/pengumuman', label: 'Pengumuman', icon: Megaphone },
  { to: '/layanan', label: 'Layanan', icon: Download },
  { to: '/admin', label: 'Admin', icon: ShieldCheck },
]

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className="relative grid size-10 shrink-0 place-items-center rounded-[0.65rem] bg-navy-900 text-lg font-extrabold text-white"
        aria-hidden="true"
      >
        S
        <span className="absolute bottom-1.5 right-1.5 size-1.5 rounded-full bg-signal" />
      </span>
      <span className="leading-none">
        <span className="block text-[1.35rem] font-extrabold tracking-[-0.03em] text-navy-950">
          Sapa<span className="sapa-underline">Unit</span>
        </span>
        <span className="mt-1 block text-[0.68rem] font-semibold tracking-[0.08em] text-slate-500">
          LAYANAN KAMPUS
        </span>
      </span>
    </span>
  )
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white pb-[4.75rem] lg:pb-0">
      <div className="bg-navy-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="font-semibold">Unit Layanan Mahasiswa</p>
          <p className="hidden text-slate-300 sm:block">Senin–Jumat · 08.30–15.00 WIB</p>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/" aria-label="SapaUnit, kembali ke beranda">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigasi utama">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `border-b-[3px] py-2 text-[0.95rem] font-bold transition ${
                    isActive
                      ? 'border-signal text-navy-950'
                      : 'border-transparent text-slate-600 hover:text-navy-950'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3.5 py-2 text-sm font-bold text-navy-900 transition hover:border-navy-900 hover:bg-navy-50"
            >
              <UserRound className="size-4" aria-hidden="true" />
              Masuk Admin
            </Link>
          </nav>

          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-2 text-sm font-bold text-navy-900 lg:hidden"
          >
            <UserRound className="size-4" aria-hidden="true" />
            Admin
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-navy-950 text-slate-200">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
          <div>
            <p className="text-xl font-extrabold tracking-tight text-white">
              Sapa<span className="sapa-underline">Unit</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
              Portal informasi dan layanan unit kampus. Proyek demo mandiri dengan unit serta data
              fiktif.
            </p>
          </div>
          <div>
            <p className="font-bold text-white">Navigasi</p>
            <ul className="mt-3 space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link className="text-slate-300 hover:text-white hover:underline" to={item.to}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-white">Meja layanan</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Gedung Layanan Mahasiswa, Lantai 1
              <br />
              Senin–Jumat, 08.30–15.00 WIB
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-400">
          © 2026 SapaUnit
        </div>
      </footer>

      <nav
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-slate-200 bg-white lg:hidden"
        aria-label="Navigasi bawah"
      >
        {mobileNavItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative flex min-h-[4.75rem] flex-col items-center justify-center gap-1 px-1 text-[0.72rem] font-bold ${
                  isActive ? 'text-navy-950' : 'text-slate-500'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute inset-x-5 top-0 h-[3px] rounded-b bg-signal" />
                  )}
                  <Icon className="size-5" aria-hidden="true" />
                  {item.label}
                </>
              )}
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}
