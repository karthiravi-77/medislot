import { NextRequest, NextResponse } from 'next/server'
import { getDoctorById } from '@/lib/doctors'
import { createEvent as createAppointment } from '@/lib/calendar'
import { sendBookingEmail as sendBookingConfirmation } from '@/lib/email'
import { saveBooking, getBookingsByEmail, seedDemoData } from '@/lib/store'
import type { Booking, VisitType } from '@/lib/types'

// ── GET: fetch patient appointment history (Fasten-inspired timeline) ──────────
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const email = searchParams.get('email')

  // Always seed demo data so dashboard works out of the box
  seedDemoData()

  if (!email) {
    return NextResponse.json({ error: 'email required' }, { status: 400 })
  }

  const bookings = getBookingsByEmail(email)
  return NextResponse.json({ bookings, total: bookings.length })
}

// ── POST: create new appointment ──────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { doctorId, patientName, patientEmail,
            patientPhone, datetime, reason, visitType } = body

    if (!doctorId || !patientName || !patientEmail || !patientPhone || !datetime || !reason || !visitType)
      return NextResponse.json({ error: 'All fields required' }, { status: 400 })

    const doctor = getDoctorById(doctorId)
    if (!doctor) return NextResponse.json({ error: 'Doctor not found' }, { status: 404 })

    const bookingId = `MS-${Date.now().toString(36).toUpperCase()}`

    const googleEventId = await createAppointment({
      calendarId:  doctor.calendarId,
      summary: `MediSlot: ${patientName} with Dr. ${doctor.name}`,
      description: `Reason: ${reason}\nPhone: ${patientPhone}\nBooking via MediSlot`,
      start: datetime,
      end: new Date(new Date(datetime).getTime() + 30 * 60000).toISOString(),
    })

    const booking: Booking = {
      bookingId, doctorId,
      doctorName:  doctor.name,
      specialty:   doctor.specialty,
      sdgTarget:   doctor.sdgTarget,
      patientName, patientEmail, patientPhone,
      datetime, reason, visitType: visitType as VisitType,
      status: 'Scheduled',
      googleEventId: googleEventId?.id ?? undefined,
      createdAt: new Date().toISOString(),
    }
    saveBooking(booking)

    await sendBookingConfirmation({
      to: patientEmail,
      patientName, 
      doctorName: doctor.name,
      datetime: new Date(datetime).toLocaleString('en-IN'),
      bookingId,
      reason
    })

    return NextResponse.json({
      success:    true,
      bookingId,
      doctorName: doctor.name,
      datetime, patientName, patientEmail, visitType,
    })
  } catch (err) {
    console.error('[/api/appointments POST]', err)
    return NextResponse.json({ error: 'Booking failed. Try again.' }, { status: 500 })
  }
}

