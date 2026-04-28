import type { Doctor } from './types'

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-001',
    name: 'Dr. Karthi R',
    calendarId: 'karthigeneralmail@gmail.com', 
    sdgTarget: '3.8', 
    specialization: 'General Medicine',
    specialty: 'General Medicine',
    qualification: 'MBBS, MD (General Medicine)',
    avatar: '/doctor-1.jpg',
    avatarColor: 'from-green-500 to-teal-600',
    avatarInitials: 'KR',
    rating: 4.8,
    experience: 5,
    fee: 500,
    languages: ['Tamil', 'English'],
    available: true
  }
]

export function getDoctorById(id: string) {
  return DOCTORS.find((d) => d.id === id)
}

export { SDG_COLORS, SDG_LABELS, SPECIALTY_ICONS } from './types'

