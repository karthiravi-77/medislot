'use client'
import { TimeSlot } from '@/lib/types'
import clsx from 'clsx'

export default function TimeSlots({ slots, selectedSlot, onSelect, loading }: {
  slots: TimeSlot[]; selectedSlot: string|null
  onSelect: (s: TimeSlot) => void; loading: boolean
}) {
  if (loading) return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
      {Array.from({length:12}).map((_,i)=><div key={i} className="h-10 rounded-lg skeleton"/>)}
    </div>
  )
  if (slots.length===0)
    return <p className="text-sm text-gray-500 text-center py-8">No slots. Try another date.</p>
  return (
    <div>
      <p className="text-xs text-gray-400 mb-3">{slots.filter(s=>s.available).length} of {slots.length} slots available</p>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {slots.map(slot=>(
          <button key={slot.datetime} disabled={!slot.available} onClick={()=>onSelect(slot)}
            className={clsx('py-2 text-sm rounded-lg border font-medium transition-all',
              slot.available
                ? selectedSlot===slot.datetime
                  ? 'bg-green-600 text-white border-green-600 scale-95'
                  : 'border-gray-200 text-gray-700 hover:border-green-400 hover:bg-green-50'
                : 'border-gray-100 text-gray-300 bg-gray-50 cursor-not-allowed line-through')}>
            {slot.time}
          </button>
        ))}
      </div>
    </div>
  )
}