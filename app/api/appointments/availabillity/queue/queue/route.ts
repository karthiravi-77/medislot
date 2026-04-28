import { NextRequest, NextResponse } from 'next/server'
import { getBookingsByDoctor, updateStatus, seedDemoData } from '@/lib/store'
import { AppointmentStatus } from '@/lib/types'

// GET: Fetch doctor's patient queue (OpenMRS-inspired)
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const doctorId = searchParams.get('doctorId')
  seedDemoData()
  if (!doctorId)
    return NextResponse.json({ error: 'doctorId required' }, { status: 400 })
  const bookings = getBookingsByDoctor(doctorId)
  return NextResponse.json({ bookings, total: bookings.length })
}

// PATCH: Advance OpenMRS status flow
// Scheduled → CheckedIn → WithDoctor → Completed
export async function PATCH(req: NextRequest) {
  const { bookingId, status } = await req.json()
  const valid: AppointmentStatus[] = [
    'Scheduled','CheckedIn','WithDoctor','Completed','Cancelled','NoShow'
  ]
  if (!valid.includes(status))
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
  const ok = updateStatus(bookingId, status as AppointmentStatus)
  if (!ok)
    return NextResponse.json({ error: 'Booking not found' }, { status: 404 })
  return NextResponse.json({ success: true, bookingId, status })
}