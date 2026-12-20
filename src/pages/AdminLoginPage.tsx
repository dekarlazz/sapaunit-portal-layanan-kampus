import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { isAdminSignedIn, signInAdmin } from '../lib/auth'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAdminSignedIn()) {
    return <Navigate to="/admin" replace />
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (signInAdmin(username, password)) {
      navigate('/admin', { replace: true })
      return
    }
    setError('Nama pengguna atau kata sandi tidak sesuai.')
  }

  return (
    <main className="grid min-h-screen bg-paper lg:grid-cols-[1fr_28rem]">
      <section className="hidden bg-navy-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="text-xl font-extrabold tracking-tight">
          SapaUnit
        </Link>
        <div className="max-w-xl">
          <p className="text-sm font-bold text-signal">Panel pengelola unit</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight">
            Kelola pengumuman dari satu tempat.
          </h1>
          <p className="mt-4 leading-7 text-slate-300">
            Buat draf, perbarui isi, dan terbitkan informasi layanan mahasiswa melalui dashboard
            admin.
          </p>
        </div>
        <p className="text-sm text-slate-400">Unit Layanan Mahasiswa</p>
      </section>

      <section className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-sm">
          <Link to="/" className="text-xl font-extrabold text-navy-950 lg:hidden">
            SapaUnit
          </Link>
          <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-navy-950 lg:mt-0">
            Masuk Admin
          </h1>
          <p className="mt-2 leading-6 text-slate-600">
            Gunakan akun pengelola untuk membuka dashboard.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block font-bold text-slate-700">
              Nama pengguna
              <input
                required
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 font-medium outline-none transition focus:border-navy-800 focus:ring-4 focus:ring-navy-100"
                placeholder="Nama pengguna"
              />
            </label>
            <label className="block font-bold text-slate-700">
              Kata sandi
              <input
                required
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 font-medium outline-none transition focus:border-navy-800 focus:ring-4 focus:ring-navy-100"
                placeholder="Kata sandi"
              />
            </label>

            {error && (
              <p className="rounded-md bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-md bg-navy-900 px-5 py-3 font-bold text-white transition hover:bg-navy-800"
            >
              Masuk ke dashboard
            </button>
          </form>

          <Link to="/" className="mt-6 inline-block text-sm font-bold text-navy-800 hover:underline">
            ← Kembali ke portal publik
          </Link>
        </div>
      </section>
    </main>
  )
}
