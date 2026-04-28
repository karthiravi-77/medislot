'use client'
// OpenMRS-inspired: Doctor's patient queue board
import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Booking } from '@/lib/types'
import { getDoctorById } from '@/lib/doctors'
import QueueBoard from '@/components/QueueBoard'

export default function DoctorPage() {
  const { id } = useParams<{ id: string }>()
  const doctor = getDoctorById(id)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading,  setLoading]  = useState(false)

  useEffect(() => {
    fetch(`/api/appointments/queue?doctorId=${id}`)
      .then(r=>r.json()).then(d=>setBookings(d.bookings||[]))
  }, [id])

  async function handleStatus(bookingId: string, status: string) {
    setLoading(true)
    await fetch('/api/appointments/queue', {
      method:'PATCH', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({bookingId,status}),
    })
    const res = await fetch(`/api/appointments/queue?doctorId=${id}`)
    const d   = await res.json()
    setBookings(d.bookings||[])
    setLoading(false)
  }

  if (!doctor) return <p className="text-center py-20">Doctor not found</p>

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{doctor.name}</h1>
        <p className="text-gray-500 text-sm">
          OpenMRS-style patient queue · {bookings.length} appointments today
        </p>
      </div>
      <QueueBoard bookings={bookings} onStatusChange={handleStatus} loading={loading}/>
    </div>
  )
}