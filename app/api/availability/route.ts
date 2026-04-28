import { NextRequest, NextResponse } from 'next/server'
import { getDoctorById } from '@/lib/doctors'
import { getAvailableSlots } from '@/lib/calendar'
import { format, addDays } from 'date-fns'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const doctorId = searchParams.get('doctorId')
    const date = searchParams.get('date')
    const findNext = searchParams.get('findNext')

    if (!doctorId) {
      return NextResponse.json({ error: 'Doctor ID required' }, { status: 400 })
    }

    const doctor = getDoctorById(doctorId)
    if (!doctor) {
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 })
    }

    // Find next available date
    if (findNext === 'true') {
      let checkDate = new Date()
      for (let i = 0; i < 30; i++) {
        const dateStr = format(checkDate, 'yyyy-MM-dd')
        const slots = await getAvailableSlots(doctor.calendarId, dateStr)
        if (slots.length > 0) {
          return NextResponse.json({
            nextAvailable: {
              date: dateStr,
              slot: { datetime: `${dateStr}T${slots[0]}`, time: slots[0], available: true }
            }
          })
        }
        checkDate = addDays(checkDate, 1)
      }
      return NextResponse.json({ nextAvailable: null })
    }

    // Get slots for specific date
    if (!date) {
      return NextResponse.json({ error: 'Date required' }, { status: 400 })
    }

    const slots = await getAvailableSlots(doctor.calendarId, date)
    const formattedSlots = slots.map((time: string) => ({
      datetime: `${date}T${time}`,
      time,
      available: true
    }))

    return NextResponse.json({ slots: formattedSlots })
  } catch (err) {
    console.error('[/api/availability]', err)
    return NextResponse.json({ error: 'Failed to fetch slots' }, { status: 500 })
  }
}

