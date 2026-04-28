'use client'
// Fasten-inspired: personal health record dashboard
import { useState, useEffect } from 'react'
import { Booking } from '@/lib/types'
import HealthTimeline from '@/components/HealthTimeline'
import ImpactStats from '@/components/ImpactStats'

export default function DashboardPage() {
  const [email,    setEmail]    = useState('demo@medislot.health')
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading,  setLoading]  = useState(false)

  useEffect(() => { load('demo@medislot.health') }, [])

  async function load(e: string) {
    setLoading(true)
    const res  = await fetch(`/api/appointments?email=${encodeURIComponent(e)}`)
    const data = await res.json()
    setBookings(data.bookings || [])
    setLoading(false)
  }

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <h1 className="text-2xl font-bold mb-1">My Health Record</h1>
      <p className="text-gray-500 text-sm mb-6">
        Fasten-inspired encounter timeline · All your appointments
      </p>

      <div className="flex gap-2 mb-8">
        <input value={email} onChange={e=>setEmail(e.target.value)}
          placeholder="your@email.com"
          className="flex-1 border rounded-xl px-4 py-2.5 text-sm focus:border-green-500 outline-none"/>
        <button onClick={()=>load(email)}
          className="bg-green-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-green-700">
          Load
        </button>
      </div>

      {loading && <div className="space-y-3">
        {[1,2,3].map(i=><div key={i} className="h-20 rounded-xl skeleton"/>)}
      </div>}

      {!loading && <HealthTimeline bookings={bookings}/>}
    </div>
  )
}