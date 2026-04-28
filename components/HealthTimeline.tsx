'use client'
// Fasten-inspired health encounter timeline
import { Booking, VISIT_TYPE_COLORS, VISIT_TYPE_LABELS } from '@/lib/types'
import { SDG_COLORS, SDG_LABELS, SPECIALTY_ICONS } from '@/lib/doctors'
import { format, isAfter } from 'date-fns'
import clsx from 'clsx'
import AppointmentStatusBadge from './AppointmentStatus'

export default function HealthTimeline({ bookings }: { bookings: Booking[] }) {
  if (bookings.length===0) return (
    <div className="text-center py-12 text-gray-400">
      <div className="text-4xl mb-3">📋</div>
      <p className="font-medium">No appointments yet</p>
      <p className="text-sm mt-1">Your health timeline appears after booking</p>
    </div>
  )
  const upcoming = bookings.filter(b=>isAfter(new Date(b.datetime),new Date()))
  const past     = bookings.filter(b=>!isAfter(new Date(b.datetime),new Date()))
  const Section = ({title,items}:{title:string;items:Booking[]}) =>
    items.length===0 ? null : (
      <div className="mb-8">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">{title}</h3>
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gray-100"/>
          <div className="space-y-4">
            {items.map(b=>(
              <div key={b.bookingId} className="relative flex gap-4 pl-12">
                <div className={clsx('absolute left-3.5 w-3 h-3 rounded-full border-2 border-white shadow top-4',
                  b.status==='Completed'?'bg-green-500':b.status==='Scheduled'?'bg-amber-400':'bg-blue-400')}/>
                <div className="flex-1 bg-white border border-gray-100 rounded-xl p-4 animate-fade-in">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold">{SPECIALTY_ICONS[b.specialty]} {b.doctorName}</span>
                        <span className={clsx('text-xs px-2 py-0.5 rounded-full border font-medium',VISIT_TYPE_COLORS[b.visitType])}>{VISIT_TYPE_LABELS[b.visitType]}</span>
                      </div>
                      <p className="text-xs text-gray-500">{format(new Date(b.datetime),'EEEE, d MMM yyyy · hh:mm a')}</p>
                      <p className="text-sm text-gray-600 mt-1">{b.reason}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <AppointmentStatusBadge status={b.status}/>
                      <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium',SDG_COLORS[b.sdgTarget])}>{SDG_LABELS[b.sdgTarget]}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  return <div><Section title="📅 Upcoming" items={upcoming}/><Section title="✅ Past" items={past}/></div>
}