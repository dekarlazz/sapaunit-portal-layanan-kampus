import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from './components/AdminLayout'
import Layout from './components/Layout'
import { initialAnnouncements } from './data'
import { loadAnnouncements, saveAnnouncements } from './lib/storage'
import AdminLoginPage from './pages/AdminLoginPage'
import AdminPage from './pages/AdminPage'
import AnnouncementsPage from './pages/AnnouncementsPage'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import type { Announcement } from './types'

export default function App() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => loadAnnouncements())

  useEffect(() => {
    saveAnnouncements(announcements)
  }, [announcements])

  function saveAnnouncement(announcement: Announcement) {
    setAnnouncements((current) => {
      const exists = current.some((item) => item.id === announcement.id)
      return exists
        ? current.map((item) => (item.id === announcement.id ? announcement : item))
        : [announcement, ...current]
    })
  }

  function deleteAnnouncement(id: string) {
    setAnnouncements((current) => current.filter((item) => item.id !== id))
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage announcements={announcements} />} />
        <Route path="pengumuman" element={<AnnouncementsPage announcements={announcements} />} />
        <Route path="layanan" element={<ServicesPage />} />
      </Route>

      <Route path="admin/login" element={<AdminLoginPage />} />
      <Route element={<AdminLayout />}>
        <Route
          path="admin"
          element={
            <AdminPage
              announcements={announcements}
              onSave={saveAnnouncement}
              onDelete={deleteAnnouncement}
              onReset={() => setAnnouncements(initialAnnouncements)}
            />
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
