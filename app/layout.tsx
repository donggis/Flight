import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Reroute — Flight Disruption Protection',
  description: 'Real-time flight monitoring, automatic compensation claims, and faster rebooking.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">
        <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <a href="/" className="text-xl font-bold text-blue-600">✈ Reroute</a>
          <div className="flex gap-6 text-sm text-gray-600">
            <a href="/calculator" className="hover:text-blue-600">Calculator</a>
            <a href="/dashboard" className="hover:text-blue-600">Dashboard</a>
            <a href="/profile" className="hover:text-blue-600">Profile</a>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="border-t border-gray-100 px-6 py-8 text-center text-sm text-gray-400 mt-16">
          © 2026 Reroute · Flight disruption protection for frequent travelers
        </footer>
      </body>
    </html>
  )
}
