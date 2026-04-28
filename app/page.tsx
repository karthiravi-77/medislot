import DoctorCard from '@/components/DoctorCard'
import ImpactStats from '@/components/ImpactStats'
import { DOCTORS } from '@/lib/doctors'

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="mb-10">
        <div className="bg-gradient-to-br from-green-600 to-teal-600 rounded-3xl px-8 py-12 text-white text-center">
          <p className="text-green-200 text-sm font-medium mb-3 tracking-wide uppercase">
            UN SDG 3 · OpenMRS + Fasten + OpenEMR Inspired
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{fontFamily:'Sora,sans-serif'}}>
            Book a Doctor in 30 Seconds
          </h1>
          <p className="text-green-100 text-base max-w-lg mx-auto">
            No login required. Real-time availability.
            Mobile-first for rural access. SDG 3.8 universal health coverage.
          </p>
          <div className="flex justify-center gap-8 mt-8">
            {[{v:'5',l:'Doctors'},{v:'5',l:'Specialties'},{v:'5+',l:'Languages'}].map(s=>(
              <div key={s.l} className="text-center">
                <div className="text-2xl font-bold">{s.v}</div>
                <div className="text-green-200 text-xs">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fasten-inspired SDG Impact Dashboard */}
      <ImpactStats />

      {/* SDG 3 Target Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
        {[
          {target:'3.1',icon:'🤱',title:'Maternal Health',desc:'Prenatal & obstetric care bookings'},
          {target:'3.4',icon:'🧠',title:'Mental Well-being',desc:'Therapy & psychiatry scheduling'},
          {target:'3.8',icon:'🏥',title:'Universal Coverage',desc:'Healthcare for everyone, no login'},
        ].map(item=>(
          <div key={item.target} className="bg-white border border-gray-100 rounded-xl p-4 flex gap-3">
            <span className="text-2xl">{item.icon}</span>
            <div>
              <p className="text-xs text-gray-400 font-medium">UN SDG {item.target}</p>
              <p className="font-semibold text-gray-800 text-sm">{item.title}</p>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Doctor Grid */}
      <section>
        <h2 className="text-xl font-semibold text-gray-800 mb-5">Available Doctors</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DOCTORS.map(doctor => <DoctorCard key={doctor.id} doctor={doctor} />)}
        </div>
      </section>
    </div>
  )
}