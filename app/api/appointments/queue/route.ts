import { NextRequest, NextResponse } from 'next/server'

// In-memory store for demo (replace with DB in production)
const bookingsStore: any[] = []

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const doctorId = searchParams.get('doctorId')

    if (!doctorId) {
      return NextResponse.json({ error: 'Doctor ID required' }, { status: 400 })
    }

    const bookings = bookingsStore.filter(b => b.doctorId === doctorId)
    return NextResponse.json({ bookings })
  } catch (err) {
    console.error('[/api/appointments/queue GET]', err)
    return NextResponse.json({ error: 'Failed to fetch queue' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json()
    const { bookingId, status } = body

    if (!bookingId || !status) {
      return NextResponse.json({ error: 'Booking ID and status required' }, { status: 400 })
    }

    const booking = bookingsStore.find(b => b.bookingId === bookingId)
    if (booking) {
      booking.status = status
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[/api/appointments/queue PATCH]', err)
    return NextResponse.json({ error: 'Failed to update status' }, { status: 500 })
  }
}

