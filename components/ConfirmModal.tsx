'use client'
import { BookingConfirmation, VISIT_TYPE_LABELS } from '@/lib/types'
import Link from 'next/link'

export default function ConfirmModal({ confirmation: c, onClose }: {
  confirmation: BookingConfirmation; onClose: ()=>void
}) {
  const date = new Date(c.datetime).toLocaleString('en-IN',{
    weekday:'long',year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit'
  })
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 animate-slide-up">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-center mb-1">Appointment Confirmed!</h2>
        <p className="text-sm text-gray-500 text-center mb-6">Confirmation sent to {c.patientEmail}</p>
        <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2 text-sm">
          {[
            ['Booking ID', `#${c.bookingId}`],
            ['Doctor', c.doctorName],
            ['Visit type', VISIT_TYPE_LABELS[c.visitType]],
            ['Patient', c.patientName],
          ].map(([k,v])=>(
            <div key={k} className="flex justify-between">
              <span className="text-gray-500">{k}</span>
              <span className="font-medium">{v}</span>
            </div>
          ))}
          <div className="flex flex-col">
            <span className="text-gray-500">Date & Time</span>
            <span className="font-medium">{date}</span>
          </div>
        </div>
        <div className="bg-purple-50 border border-purple-100 rounded-xl p-3 mb-6 text-center">
          <p className="text-xs text-purple-600 font-medium mb-1">🧠 Mental Health Crisis</p>
          <p className="text-xs text-purple-500">India: <strong>iCall 9152987821</strong> | USA: <strong>988</strong></p>
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 border border-gray-200 text-sm font-medium rounded-xl hover:bg-gray-50">Book Another</button>
          <Link href="/dashboard" className="flex-1 py-2.5 bg-green-600 text-white text-sm font-medium rounded-xl text-center hover:bg-green-700">View My Health →</Link>
        </div>
      </div>
    </div>
  )
}