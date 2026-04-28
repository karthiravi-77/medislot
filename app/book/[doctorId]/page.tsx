'use client'
import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { format } from 'date-fns'
import { getDoctorById, SPECIALTY_ICONS } from '@/lib/doctors'
import { TimeSlot, VisitType, VISIT_TYPE_LABELS, BookingConfirmation } from '@/lib/types'
import TimeSlots from '@/components/TimeSlots'
import ConfirmModal from '@/components/ConfirmModal'

export default function BookPage() {
  const { doctorId } = useParams<{ doctorId: string }>()
  const doctor = getDoctorById(doctorId)
  const [date,         setDate]         = useState(format(new Date(), 'yyyy-MM-dd'))
  const [slots,        setSlots]        = useState<TimeSlot[]>([])
  const [selected,     setSelected]     = useState<string|null>(null)
  const [visitType,    setVisitType]    = useState<VisitType>('new-patient')
  const [form,         setForm]         = useState({name:'',email:'',phone:'',reason:''})
  const [loading,      setLoading]      = useState(false)
  const [submitting,   setSubmitting]   = useState(false)
  const [error,        setError]        = useState('')
  const [confirmation, setConfirmation] = useState<BookingConfirmation|null>(null)
  const [nextLoading,  setNextLoading]  = useState(false)

  useEffect(() => { fetchSlots(date) }, [date])

  async function fetchSlots(d: string) {
    setLoading(true); setSelected(null)
    const res  = await fetch(`/api/availability?doctorId=${doctorId}&date=${d}`)
    const data = await res.json()
    setSlots(data.slots || [])
    setLoading(false)
  }

  // OpenEMR-inspired: Find Next Available button
  async function findNext() {
    setNextLoading(true)
    const res  = await fetch(`/api/availability?doctorId=${doctorId}&findNext=true`)
    const data = await res.json()
    if (data.nextAvailable) {
      setDate(data.nextAvailable.date)
      setSelected(data.nextAvailable.slot.datetime)
    }
    setNextLoading(false)
  }

  async function submit() {
    if (!selected||!form.name||!form.email||!form.phone||!form.reason) {
      setError('Fill all fields and select a time slot'); return
    }
    setSubmitting(true); setError('')
    const res  = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ doctorId, ...form, date, time: selected.split('T')[1], visitType }),
    })
    const data = await res.json()
    if (!res.ok) { setError(data.error); setSubmitting(false); return }
    setConfirmation(data)
    setSubmitting(false)
  }

  if (!doctor) return <p className="text-center py-20 text-gray-400">Doctor not found</p>

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{SPECIALTY_ICONS[doctor.specialty]} {doctor.name}</h1>
        <p className="text-gray-500 text-sm">{doctor.specialty} · {doctor.qualification}</p>
      </div>

      {/* OpenMRS-inspired: Visit Type selector */}
      <div className="bg-white rounded-2xl border p-5 mb-4">
        <h2 className="font-semibold text-sm mb-3">Visit type</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(Object.keys(VISIT_TYPE_LABELS) as VisitType[]).map(vt=>(
            <button key={vt} onClick={()=>setVisitType(vt)}
              className={`text-xs py-2 rounded-lg border font-medium transition-all
                ${visitType===vt?'bg-green-600 text-white border-green-600':'border-gray-200 hover:border-green-300'}`}>
              {VISIT_TYPE_LABELS[vt]}
            </button>
          ))}
        </div>
      </div>

      {/* Date picker + Next Available */}
      <div className="bg-white rounded-2xl border p-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-sm">Select date</h2>
          <button onClick={findNext} disabled={nextLoading}
            className="text-xs text-green-600 border border-green-200 px-3 py-1.5 rounded-lg hover:bg-green-50 disabled:opacity-40">
            {nextLoading?'Finding...':"⚡ Next Available"}
          </button>
        </div>
        <input type="date" value={date} min={format(new Date(),'yyyy-MM-dd')}
          onChange={e=>setDate(e.target.value)}
          className="w-full border rounded-xl px-4 py-2.5 text-sm mb-4"/>
        <TimeSlots slots={slots} selectedSlot={selected}
          onSelect={s=>setSelected(s.datetime)} loading={loading}/>
      </div>

      {/* Patient details */}
      <div className="bg-white rounded-2xl border p-5 mb-4">
        <h2 className="font-semibold text-sm mb-3">Your details</h2>
        {[
          {f:'name',    ph:'Full name'},
          {f:'email',   ph:'Email address'},
          {f:'phone',   ph:'Phone number'},
          {f:'reason',  ph:'Reason for visit'},
        ].map(({f,ph})=>(
          <input key={f} placeholder={ph} value={(form as any)[f]}
            onChange={e=>setForm(p=>({...p,[f]:e.target.value}))}
            className="w-full border rounded-xl px-4 py-2.5 text-sm mb-3 last:mb-0 focus:border-green-500 outline-none"/>
        ))}
      </div>

      {error && <p className="text-red-500 text-sm mb-3 px-1">{error}</p>}

      <button onClick={submit} disabled={submitting}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 rounded-2xl transition-colors disabled:opacity-40">
        {submitting?'Booking...':'Confirm Appointment ✓'}
      </button>

      {confirmation && (
        <ConfirmModal confirmation={confirmation} onClose={()=>setConfirmation(null)}/>
      )}
    </div>
  )
}

