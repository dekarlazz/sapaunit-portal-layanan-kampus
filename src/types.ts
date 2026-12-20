export type AnnouncementCategory = 'Akademik' | 'Beasiswa' | 'Kegiatan' | 'Layanan'
export type AnnouncementStatus = 'draft' | 'published'

export interface Announcement {
  id: string
  title: string
  category: AnnouncementCategory
  date: string
  summary: string
  body: string
  status: AnnouncementStatus
}

export interface AgendaItem {
  id: string
  title: string
  date: string
  time: string
  location: string
}

export interface ServiceItem {
  id: string
  title: string
  description: string
  hours: string
}

export interface DocumentItem {
  id: string
  title: string
  description: string
  fileName: string
  size: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}
