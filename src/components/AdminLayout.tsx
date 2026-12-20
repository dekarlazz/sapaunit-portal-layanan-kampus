import { ExternalLink, FileText, LogOut } from 'lucide-react'
import { Link, Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { isAdminSignedIn, signOutAdmin } from '../lib/auth'

export default function AdminLayout() {
  const navigate = useNavigate()

  if (!isAdminSignedIn()) {
    return <Navigate to="/admin/login" replace />
  }

  function handleSignOut() {
    signOutAdmin()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="bg-navy-950 text-white lg:min-h-screen">
        <div className="flex items-center justify-between gap-4 px-5 py-5 lg:block lg:px-6 lg:py-7">
          <div>
            <Link to="/admin" className="text-xl font-extrabold tracking-tight">
              SapaUnit
            </Link>
            <p className="mt-1 hidden text-sm text-slate-300 lg:block">Panel pengelola unit</p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 rounded-md border border-white/25 px-3 py-2 text-sm font-semibold hover:bg-white/10 lg:hidden"
          >
            <LogOut className="size-4" aria-hidden="true" />
            Keluar
          </button>
        </div>

        <nav className="hidden px-3 lg:block" aria-label="Navigasi admin">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold ${
                isActive ? 'bg-white text-navy-950' : 'text-slate-200 hover:bg-white/10'
              }`
            }
          >
            <FileText className="size-4" aria-hidden="true" />
            Pengumuman
          </NavLink>
          <Link
            to="/"
            className="mt-1 flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/10"
          >
            <ExternalLink className="size-4" aria-hidden="true" />
            Lihat portal publik
          </Link>
        </nav>

        <div className="mt-10 hidden border-t border-white/15 px-6 py-5 lg:block">
          <p className="text-sm font-bold">Admin Unit</p>
          <p className="mt-0.5 text-xs text-slate-300">Pengelola konten</p>
          <button
            type="button"
            onClick={handleSignOut}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white hover:underline"
          >
            <LogOut className="size-4" aria-hidden="true" />
            Keluar
          </button>
        </div>
      </aside>

      <main className="min-w-0">
        <Outlet />
      </main>
    </div>
  )
}
