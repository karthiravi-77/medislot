import { Resend } from 'resend'
import BookingConfirmation from '../emails/BookingConfirmation'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendBookingEmail(data: {
  to: string
  patientName: string
  doctorName: string
  datetime: string
  bookingId: string
  reason?: string
}) {
  try {
    const result = await resend.emails.send({
      from: 'MediSlot <onboarding@resend.dev>',
      to: data.to,
      subject: `Appointment Confirmed - ${data.bookingId}`,
      react: BookingConfirmation({
        patientName: data.patientName,
        doctorName: data.doctorName,
        datetime: data.datetime,
        bookingId: data.bookingId,
        reason: data.reason
      })
    })
    return result
  } catch (error) {
    console.error('Email error:', error)
  }
}
