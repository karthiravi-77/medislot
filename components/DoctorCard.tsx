'use client'
import { Doctor } from '@/lib/types'
import { SDG_COLORS, SDG_LABELS, SPECIALTY_ICONS } from '@/lib/doctors'
import Link from 'next/link'
import clsx from 'clsx'

export default function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <div className={clsx(
      'relative bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col',
      'hover:shadow-md hover:-translate-y-0.5 transition-all duration-200',
      !doctor.available && 'opacity-60'
    )}>
      <span className={clsx('absolute top-4 right-4 text-xs font-medium px-2 py-0.5 rounded-full', SDG_COLORS[doctor.sdgTarget])}>
        {SDG_LABELS[doctor.sdgTarget]}
      </span>
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${doctor.avatarColor} flex items-center justify-center text-white font-bold text-lg`}>
          {doctor.avatarInitials}
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 text-lg">{doctor.name}</h3>
          <p className="text-sm text-gray-500">{SPECIALTY_ICONS[doctor.specialty]} {doctor.specialty}</p>
        </div>
      </div>
      <p className="text-xs text-gray-500 mb-1">{doctor.qualification}</p>
      <p className="text-xs text-gray-400 mb-3">{doctor.experience} yrs experience</p>
      <div className="flex flex-wrap gap-1 mb-4">
        {doctor.languages.map(l=>(
          <span key={l} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{l}</span>
        ))}
      </div>
      <div className="mt-auto">
        {doctor.available
          ? <Link href={`/book/${doctor.id}`} className="block w-full text-center bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors">Book Appointment</Link>
          : <div className="block w-full text-center bg-gray-100 text-gray-400 text-sm py-2.5 rounded-xl">Not Available</div>
        }
      </div>
    </div>
  )
}