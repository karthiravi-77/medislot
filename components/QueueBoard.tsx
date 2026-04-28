'use client'
// OpenMRS-inspired patient queue board
import { Booking } from '@/lib/types'
import { format } from 'date-fns'
import clsx from 'clsx'

const COLS = [
  {status:'Scheduled', label:'📅 Scheduled',   color:'border-amber-200 bg-amber-50'},
  {status:'CheckedIn', label:'🏥 Checked In',   color:'border-blue-200 bg-blue-50'},
  {status:'WithDoctor',label:'👨‍⚕️ With Doctor', color:'border-purple-200 bg-purple-50'},
  {status:'Completed', label:'✅ Completed',    color:'border-green-200 bg-green-50'},
]
const NEXT: Record<string,string> = {Scheduled:'CheckedIn',CheckedIn:'WithDoctor',WithDoctor:'Completed'}

export default function QueueBoard({ bookings, onStatusChange, loading }: {
  bookings: Booking[]; onStatusChange:(id:string,s:string)=>void; loading:boolean
}) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {COLS.map(({status,label,color})=>{
        const cards=bookings.filter(b=>b.status===status)
        return (
          <div key={status} className={clsx('rounded-xl border-2 p-3',color)}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">{label}</span>
              <span className="text-xs bg-white border text-gray-500 rounded-full px-2 py-0.5 font-mono">{cards.length}</span>
            </div>
            <div className="space-y-2 min-h-[80px]">
              {cards.map(b=>(
                <div key={b.bookingId} className="bg-white rounded-lg border p-3 shadow-sm animate-slide-up">
                  <p className="font-semibold text-sm">{b.patientName}</p>
                  <p className="text-xs text-gray-500">{format(new Date(b.datetime),'hh:mm a')}</p>
                  <p className="text-xs text-gray-400 truncate">{b.reason}</p>
                  {NEXT[status]&&(
                    <button onClick={()=>onStatusChange(b.bookingId,NEXT[status])} disabled={loading}
                      className="mt-2 w-full text-xs py-1 rounded-lg bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-40">
                      → {NEXT[status]}
                    </button>
                  )}
                </div>
              ))}
              {cards.length===0&&<p className="text-xs text-gray-300 text-center py-4">Empty</p>}
            </div>
          </div>
        )
      })}
    </div>
  )
}