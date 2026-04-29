'use client'

import React, { useState, useEffect } from 'react'
import { 
  Calendar, 
  Heart, 
  Activity, 
  Brain, 
  Phone, 
  Clock, 
  ChevronRight,
  Shield,
  Sparkles,
  MessageCircle,
  Music,
  Zap
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Booking } from '@/lib/types'
import HealthTimeline from '@/components/HealthTimeline'

/* ─── mock wellness data (no API yet) ───────────────────────────── */
const moodData = [
  { day: 'Mon', mood: 7, stress: 3 },
  { day: 'Tue', mood: 6, stress: 4 },
  { day: 'Wed', mood: 8, stress: 2 },
  { day: 'Thu', mood: 5, stress: 6 },
  { day: 'Fri', mood: 7, stress: 3 },
  { day: 'Sat', mood: 9, stress: 1 },
  { day: 'Sun', mood: 8, stress: 2 },
]

const wellnessTips = [
  { icon: <Brain className="w-5 h-5" />, title: '5-4-3-2-1 Grounding', desc: 'Reduce anxiety in 2 minutes', color: 'bg-purple-100 text-purple-600' },
  { icon: <Music className="w-5 h-5" />, title: 'Sound Therapy', desc: 'Binaural beats for focus', color: 'bg-blue-100 text-blue-600' },
  { icon: <Zap className="w-5 h-5" />, title: 'Micro-break', desc: '20-20-20 eye exercise', color: 'bg-amber-100 text-amber-600' },
]

/* ─── types ─────────────────────────────────────────────────────── */
type ChatMsg = { type: 'bot' | 'user'; text: string }

/* ─── component ─────────────────────────────────────────────────── */
export default function DashboardPage() {
  const [email, setEmail] = useState('demo@medislot.health')
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(false)

  /* wellness state */
  const [moodScore, setMoodScore] = useState(7)
  const [showChatbot, setShowChatbot] = useState(false)
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    { type: 'bot', text: "Hi! I'm MediBot. How are you feeling today? 🌟" }
  ])
  const [inputMessage, setInputMessage] = useState('')

  /* load appointments on mount */
  useEffect(() => { load('demo@medislot.health') }, [])

  async function load(e: string) {
    setLoading(true)
    try {
      const res = await fetch(`/api/appointments?email=${encodeURIComponent(e)}`)
      const data = await res.json()
      setBookings(data.bookings || [])
    } catch (err) {
      console.error('Dashboard load error:', err)
    } finally {
      setLoading(false)
    }
  }

  /* crisis detection: mood < 4 triggers chatbot intervention */
  useEffect(() => {
    if (moodScore < 4) {
      setChatMessages(prev => [
        ...prev,
        {
          type: 'bot',
          text: "I notice you might be having a tough day. Would you like me to connect you with a counselor or show breathing exercises?"
        }
      ])
    }
  }, [moodScore])

  /* greeting by time */
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return { text: 'Good Morning', emoji: '🌅', sub: 'Start your day with wellness' }
    if (hour < 17) return { text: 'Good Afternoon', emoji: '☀️', sub: 'Take a mindful break' }
    return { text: 'Good Evening', emoji: '🌙', sub: 'Wind down peacefully' }
  }
  const greeting = getGreeting()

  /* chatbot send */
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return
    setChatMessages(prev => [...prev, { type: 'user', text: inputMessage }])
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          type: 'bot',
          text: "I understand. Remember, it's okay to not be okay. Would you like me to suggest a breathing exercise or connect you with a counselor?"
        }
      ])
    }, 1000)
    setInputMessage('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30 font-sans">
      {/* ── Crisis Banner ───────────────────────────── */}
      <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white px-4 py-2 text-center text-sm font-medium animate-pulse">
        <Phone className="inline w-4 h-4 mr-2" />
        24/7 Crisis Support: India: 9152987821 | USA: 988 Suicide &amp; Crisis Lifeline
      </div>

      {/* ── Header ──────────────────────────────────── */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
              M
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">MediSlot</h1>
              <p className="text-xs text-slate-500">SDG 3: Good Health &amp; Well-being</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowChatbot(!showChatbot)}
              className="relative p-2 bg-teal-50 text-teal-600 rounded-full hover:bg-teal-100 transition-all"
            >
              <MessageCircle className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
              KR
            </div>
          </div>
        </div>
      </header>

      {/* ── Main ────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero */}
        <div className="mb-8 bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-700 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <p className="text-teal-100 text-sm font-medium mb-1">{greeting.emoji} {greeting.sub}</p>
              <h2 className="text-4xl font-bold mb-2">{greeting.text}, Karthi</h2>
              <p className="text-teal-100 max-w-lg">
                Your wellness journey is 73% complete this week. Keep prioritizing your mental health!
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">12</p>
              <p className="text-xs text-teal-100">Day Streak 🔥</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Next Appointment', value: bookings[0] ? new Date(bookings[0].datetime).toLocaleDateString() : '—', icon: <Calendar className="w-5 h-5" />, color: 'bg-blue-500', trend: '+1' },
            { label: 'Mood Score', value: `${moodScore}/10`, icon: <Heart className="w-5 h-5" />, color: 'bg-rose-500', trend: '+0.5' },
            { label: 'Mindful Minutes', value: '45m', icon: <Activity className="w-5 h-5" />, color: 'bg-amber-500', trend: '+12m' },
            { label: 'Health Score', value: '85%', icon: <Shield className="w-5 h-5" />, color: 'bg-emerald-500', trend: '+3%' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div className={`${stat.color} text-white p-2 rounded-xl`}>{stat.icon}</div>
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">{stat.trend}</span>
              </div>
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
              <p className="text-sm text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Mood Chart */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500" />
                    Wellness Trends
                  </h3>
                  <p className="text-sm text-slate-500">Your mood vs stress levels this week</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 text-xs font-medium bg-teal-50 text-teal-700 rounded-full">Week</button>
                  <button className="px-3 py-1 text-xs font-medium text-slate-500 hover:bg-slate-50 rounded-full">Month</button>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={moodData}>
                  <defs>
                    <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="stressGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} domain={[0, 10]} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="mood" stroke="#14b8a6" strokeWidth={3} fill="url(#moodGradient)" />
                  <Area type="monotone" dataKey="stress" stroke="#f43f5e" strokeWidth={3} fill="url(#stressGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Upcoming Appointments (real data) */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-teal-600" />
                  Upcoming Appointments
                </h3>
                <button className="text-teal-600 text-sm font-medium hover:underline">View All</button>
              </div>

              {loading && (
                <div className="space-y-3">
                  {[1, 2, 3].map(i => <div key={i} className="h-20 rounded-xl bg-slate-100 animate-pulse" />)}
                </div>
              )}

              {!loading && bookings.length === 0 && (
                <p className="text-slate-500 text-sm">No appointments found.</p>
              )}

              {!loading && bookings.map((apt) => (
                <div key={apt.bookingId} className="group flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-teal-200 hover:bg-teal-50/30 transition-all cursor-pointer">
                  <div className="w-14 h-14 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center text-2xl">
                    👨‍⚕️
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-slate-800">{apt.doctorName}</h4>
                        <p className="text-sm text-slate-500">{apt.specialty}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        apt.status === 'Scheduled' ? 'bg-amber-100 text-amber-700' :
                        apt.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {new Date(apt.datetime).toLocaleDateString()} • {new Date(apt.datetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-xs">{apt.visitType}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-teal-600 transition-colors" />
                </div>
              ))}
            </div>

            {/* Health Timeline (legacy component) */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Health Timeline</h3>
              <HealthTimeline bookings={bookings} />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Mood Check-in */}
            <div className="bg-gradient-to-br from-violet-600 to-purple-700 rounded-3xl p-6 text-white shadow-lg">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Daily Mood Check-in
              </h3>
              <p className="text-purple-100 text-sm mb-4">How are you feeling right now?</p>

              <div className="flex justify-between mb-6">
                {['😢', '😕', '😐', '🙂', '😊'].map((emoji, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMoodScore((idx + 1) * 2)}
                    className={`text-3xl p-2 rounded-xl transition-all hover:scale-110 ${
                      moodScore === (idx + 1) * 2 ? 'bg-white/20 scale-110' : 'hover:bg-white/10'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>

              <div className="bg-white/10 rounded-xl p-3 text-center">
                <p className="text-sm font-medium">Current Mood: {moodScore}/10</p>
                <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                  <div
                    className="bg-white rounded-full h-2 transition-all duration-500"
                    style={{ width: `${moodScore * 10}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Wellness Quick Actions */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-4">Quick Wellness</h3>
              <div className="space-y-3">
                {wellnessTips.map((tip, idx) => (
                  <button key={idx} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors text-left group">
                    <div className={`${tip.color} p-2.5 rounded-xl group-hover:scale-110 transition-transform`}>
                      {tip.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-800 text-sm">{tip.title}</p>
                      <p className="text-xs text-slate-500">{tip.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </button>
                ))}
              </div>
            </div>

            {/* SDG 3 Impact */}
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-6 text-white shadow-lg">
              <div className="flex items-center gap-2 mb-3">
                <Heart className="w-5 h-5" />
                <h3 className="font-bold">Your Impact</h3>
              </div>
              <p className="text-emerald-100 text-sm mb-4">
                By prioritizing your health, you&apos;re contributing to SDG 3
              </p>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Appointments Kept</span>
                  <span className="font-bold">8/10</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div className="bg-white rounded-full h-2" style={{ width: '80%' }} />
                </div>
                <div className="flex justify-between text-sm">
                  <span>Wellness Activities</span>
                  <span className="font-bold">12 this month</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ── Floating Chatbot ────────────────────────── */}
      {showChatbot && (
        <div className="fixed bottom-4 right-4 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 z-50 overflow-hidden">
          <div className="bg-gradient-to-r from-teal-600 to-emerald-600 p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-sm">MediBot</p>
                <p className="text-xs text-teal-100">AI Wellness Assistant</p>
              </div>
            </div>
            <button onClick={() => setShowChatbot(false)} className="text-white/80 hover:text-white">✕</button>
          </div>

          <div className="h-80 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.type === 'user'
                    ? 'bg-teal-600 text-white rounded-br-md'
                    : 'bg-white text-slate-700 shadow-sm rounded-bl-md'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-slate-100 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="How are you feeling?"
                className="flex-1 px-4 py-2 bg-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <button
                onClick={handleSendMessage}
                className="p-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
