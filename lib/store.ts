import { Booking } from './types'

const DEMO_BOOKINGS: Booking[] = [
  {
    bookingId: 'MS-ABC123',
    doctorId: 'doc-001',
    doctorName: 'Dr. Karthi R',
    specialty: 'General Medicine',
    sdgTarget: '3.8',
    patientName: 'Anjali Sharma',
    patientEmail: 'anjali@example.com',
    patientPhone: '+91 98765 43210',
    datetime: '2024-11-15T10:00:00Z',
    reason: 'Annual health checkup',
    visitType: 'follow-up',
    status: 'Completed',
    googleEventId: 'event1',
    createdAt: '2024-11-10T05:00:00Z',
  },
  {
    bookingId: 'MS-DEF456',
    doctorId: 'doc-001',
    doctorName: 'Dr. Karthi R',
    specialty: 'General Medicine',
    sdgTarget: '3.8',
    patientName: 'Anjali Sharma',
    patientEmail: 'anjali@example.com',
    patientPhone: '+91 98765 43210',
    datetime: '2024-11-10T14:30:00Z',
    reason: 'Follow-up blood pressure',
    visitType: 'follow-up',
    status: 'Completed',
    googleEventId: 'event2',
    createdAt: '2024-11-08T06:00:00Z',
  },
  {
    bookingId: 'MS-GHI789',
    doctorId: 'doc-001',
    doctorName: 'Dr. Karthi R',
    specialty: 'General Medicine',
    sdgTarget: '3.8',
    patientName: 'Anjali Sharma',
    patientEmail: 'anjali@example.com',
    patientPhone: '+91 98765 43210',
    datetime: '2024-11-05T11:00:00Z',
    reason: 'Vaccination follow-up',
    visitType: 'new-patient',
    status: 'Scheduled',
    googleEventId: 'event3',
    createdAt: '2024-11-04T04:00:00Z',
  }
]

export const store: Record<string, Booking> = {}

export function saveBooking(booking: Booking) {
  store[booking.bookingId] = booking
}

export function getBookingsByEmail(email: string): Booking[] {
  return Object.values(store)
    .filter((booking: Booking) => booking.patientEmail === email)
    .sort((a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime())
}

export function seedDemoData() {
  if (Object.keys(store).length === 0) {
    DEMO_BOOKINGS.forEach(saveBooking)
  }
}

