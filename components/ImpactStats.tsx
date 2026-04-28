'use client'
// Fasten-inspired: SDG 3 health impact dashboard
const STATS = [
  {label:'Total Bookings',value:'1,247',icon:'📅',sub:'+23 this week',color:'text-green-600'},
  {label:'Maternal Care', value:'389',  icon:'🤱',sub:'SDG 3.1 impact',color:'text-rose-600'},
  {label:'Mental Health', value:'218',  icon:'🧠',sub:'SDG 3.4 impact',color:'text-purple-600'},
  {label:'No-show Rate',  value:'4.2%', icon:'📉',sub:'Down from 12%', color:'text-blue-600'},
  {label:'Avg Wait Time', value:'<2min',icon:'⚡',sub:'vs 45min phone',color:'text-amber-600'},
  {label:'Languages',     value:'5+',   icon:'🌐',sub:'EN TM HI ML TE',color:'text-teal-600'},
]
export default function ImpactStats() {
  return (
    <section className="mb-10">
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4">SDG 3 Impact Dashboard</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {STATS.map(({label,value,icon,sub,color})=>(
          <div key={label} className="bg-white border border-gray-100 rounded-xl p-4 hover:shadow-sm transition-shadow">
            <div className="text-2xl mb-2">{icon}</div>
            <div className={`text-xl font-bold ${color}`}>{value}</div>
            <div className="text-xs font-semibold text-gray-700 mt-1 leading-tight">{label}</div>
            <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
          </div>
        ))}
      </div>
    </section>
  )
}