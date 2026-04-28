import { NextRequest, NextResponse } from 'next/server'
import { getAvailableSlots, findNextAvailable } from '@/lib/calendar'
import { getDoctorById } from '@/lib/doctors'
import { format } from 'date-fns'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const doctorId = searchParams.get('doctorId')
  const date     = searchParams.get('date')
  const findNext = searchParams.get('findNext') === 'true'

  if (!doctorId)
    return NextResponse.json({ error: 'doctorId required' }, { status: 400 })

  const doctor = getDoctorById(doctorId)
  if (!doctor)           return NextResponse.json({ error: 'Doctor not found' }, { status: 404 })
  if (!doctor.available) return NextResponse.json({ error: 'Not available'   }, { status: 409 })

  // OpenEMR-inspired: "Find Next Available" across 7 days
  if (findNext) {
    const today  = format(new Date(), 'yyyy-MM-dd')
    const result = await findNextAvailable(doctor.calendarId, today, 7)
    if (!result) return NextResponse.json({ error: 'No slots in next 7 days' }, { status: 404 })
    return NextResponse.json({ nextAvailable: result, doctorName: doctor.name })
  }

  if (!date) return NextResponse.json({ error: 'date required' }, { status: 400 })

  const today = new Date(); today.setHours(0,0,0,0)
  if (new Date(date) < today)
    return NextResponse.json({ error: 'Cannot book past dates' }, { status: 400 })

  const slots = await getAvailableSlots(doctor.calendarId, date)
  return NextResponse.json({ slots, doctorName: doctor.name })
}