import { NextRequest, NextResponse } from 'next/server'
import { getDoctorById } from '@/lib/doctors'
import { createEvent } from '@/lib/calendar'
import { sendBookingEmail } from '@/lib/email'
import type { Doctor } from '@/lib/types'
import { format } from 'date-fns'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { doctorId, patientName, patientEmail, patientPhone, reason, date, time } = body

    // Validate all required fields
    if (!doctorId || !patientName || !patientEmail || !patientPhone || !date || !time || !reason)
      return NextResponse.json({ error: 'All fields required' }, { status: 400 })

    const doctor = getDoctorById(doctorId)
    if (!doctor) return NextResponse.json({ error: 'Doctor not found' }, { status: 404 })

    // Generate unique booking ID
    const bookingId = `MS-${Date.now().toString(36).toUpperCase()}`

    // Step 1: Create Google Calendar event
    const startDateTime = new Date(`${date}T${time}:00`)
    const endDateTime = new Date(startDateTime.getTime() + 30 * 60000)
    const event = await createEvent(doctor.calendarId, {
      summary: `MediSlot: ${patientName} with Dr. ${doctor.name}`,
      description: `Reason: ${reason}\nPhone: ${patientPhone}\nBooking via MediSlot` ,
      start: startDateTime.toISOString(),
      end: endDateTime.toISOString(),
    })

    // Step 2: Send confirmation email
    await sendBookingEmail({
      to: patientEmail,
      patientName,
      doctorName: doctor.name,
      datetime: format(startDateTime, 'dd MMM yyyy, hh:mm a'),
      bookingId,
      reason
    })

    return NextResponse.json({ success: true, bookingId, eventId: event?.id, message: 'Appointment booked successfully' })
  } catch (err) {
    console.error('[/api/appointments POST]', err)
    return NextResponse.json({ error: 'Booking failed. Try again.' }, { status: 500 })
  }
}
