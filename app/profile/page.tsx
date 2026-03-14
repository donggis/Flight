'use client'

import { useState } from 'react'

export default function ProfilePage() {
  const [form, setForm] = useState({
    name: 'Alice Chen',
    email: 'alice@example.com',
    locale: 'en',
    seatPreference: 'aisle',
    cabin: 'economy',
    maxStops: 1,
    connectionTolerance: 75,
    preferredAirports: 'LHR, LGW',
    loyaltyBA: 'BA123456',
    loyaltyLH: 'LH789012',
  })

  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold mb-2">Traveler Profile</h1>
      <p className="text-gray-500 text-sm mb-8">Your preferences are used to rank rebooking options and personalise alerts.</p>

      <div className="space-y-6">
        {/* Personal info */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Personal Info</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Name</label>
              <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Email</label>
              <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
        </div>

        {/* Travel preferences */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Travel Preferences</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Seat preference</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                value={form.seatPreference} onChange={e => setForm({ ...form, seatPreference: e.target.value })}>
                <option value="aisle">Aisle</option>
                <option value="window">Window</option>
                <option value="middle">Middle</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Cabin</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                value={form.cabin} onChange={e => setForm({ ...form, cabin: e.target.value })}>
                <option value="economy">Economy</option>
                <option value="business">Business</option>
                <option value="first">First</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Max stops</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                value={form.maxStops} onChange={e => setForm({ ...form, maxStops: Number(e.target.value) })}>
                <option value={0}>Direct only</option>
                <option value={1}>Up to 1 stop</option>
                <option value={2}>Up to 2 stops</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Min connection time: <span className="text-blue-600">{form.connectionTolerance} min</span>
              </label>
              <input type="range" min={30} max={180} step={15} value={form.connectionTolerance}
                onChange={e => setForm({ ...form, connectionTolerance: Number(e.target.value) })}
                className="w-full accent-blue-600 mt-2" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Preferred airports (comma-separated)</label>
            <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              value={form.preferredAirports}
              onChange={e => setForm({ ...form, preferredAirports: e.target.value })}
              placeholder="LHR, LGW, STN" />
          </div>
        </div>

        {/* Loyalty programs */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Loyalty Programs</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">British Airways (BA)</label>
              <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                value={form.loyaltyBA} onChange={e => setForm({ ...form, loyaltyBA: e.target.value })}
                placeholder="Executive Club number" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Lufthansa (LH)</label>
              <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                value={form.loyaltyLH} onChange={e => setForm({ ...form, loyaltyLH: e.target.value })}
                placeholder="Miles & More number" />
            </div>
          </div>
        </div>

        <button onClick={handleSave}
          className={`w-full py-3 rounded-xl text-sm font-semibold transition ${saved ? 'bg-green-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
          {saved ? '✓ Saved!' : 'Save preferences'}
        </button>
      </div>
    </div>
  )
}
