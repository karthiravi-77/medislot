import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'MediSlot — Book Doctor Appointments | SDG 3',
  description: 'Book doctor appointments in 30 seconds. UN SDG 3 healthcare access.',
  keywords: ['healthcare', 'SDG 3', 'appointment', 'mental health', 'maternal care'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-gray-50 font-sans">
        {/* SDG 3.4: Mental health crisis — always visible */}
        <div className="bg-purple-600 text-white text-xs text-center py-1.5 px-4">
          🧠 Mental health crisis? India: <strong>iCall 9152987821</strong> | USA: <strong>988</strong> — Free, confidential, 24/7
        </div>

        <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🩺</span>
              <span className="text-xl font-bold text-green-700" style={{fontFamily:'Sora,sans-serif'}}>MediSlot</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="text-sm text-gray-500 hover:text-green-700 font-medium transition-colors">
                My Health
              </Link>
              <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full font-medium border border-green-100">
                UN SDG 3 ✓
              </span>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>

        <footer className="border-t border-gray-100 mt-16 py-8 text-center text-xs text-gray-400 space-y-1">
          <p>MediSlot supports <strong>UN SDG 3</strong> — Good Health & Well-being</p>
          <p>Inspired by OpenEMR · OpenMRS · Fasten Health | Built for humanity 🌍</p>
          <p className="text-purple-500 font-medium">
            Crisis support: iCall 9152987821 (India) | 988 Suicide & Crisis Lifeline (USA)
          </p>
        </footer>
      </body>
    </html>
  )
}