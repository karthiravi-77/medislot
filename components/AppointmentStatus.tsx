'use client'
// OpenMRS-inspired status flow badge
import { AppointmentStatus, STATUS_COLORS, STATUS_FLOW, STATUS_ICONS } from '@/lib/types'
import clsx from 'clsx'

export default function AppointmentStatusBadge({ status, showFlow=false }: {
  status: AppointmentStatus; showFlow?: boolean
}) {
  const badge = (
    <span className={clsx('inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full', STATUS_COLORS[status])}>
      {STATUS_ICONS[status]} {status}
    </span>
  )
  if (!showFlow) return badge
  return (
    <div className="flex items-center gap-1 flex-wrap">
      {STATUS_FLOW.map((s,i)=>{
        const curr=STATUS_FLOW.indexOf(status)
        return (
          <div key={s} className="flex items-center gap-1">
            <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium border',
              s===status && STATUS_COLORS[s]+' ring-2 ring-offset-1',
              curr>i && 'bg-green-50 text-green-500 border-green-200',
              curr<i && 'bg-gray-50 text-gray-300 border-gray-200',
            )}>
              {STATUS_ICONS[s]} {s}
            </span>
            {i<STATUS_FLOW.length-1 && <span className={clsx('text-xs',curr>i?'text-green-400':'text-gray-200')}>→</span>}
          </div>
        )
      })}
    </div>
  )
}