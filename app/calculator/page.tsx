'use client'

import { useState } from 'react'

const DISTANCE_PRESETS = [
  { label: 'London → Paris (LHR–CDG)', km: 344 },
  { label: 'London → Madrid (LHR–MAD)', km: 1246 },
  { label: 'London → Rome (LHR–FCO)', km: 1432 },
  { label: 'Paris → New York (CDG–JFK)', km: 5837 },
  { label: 'Frankfurt → Dubai (FRA–DXB)', km: 4804 },
]

function calcPayout(km: number, delayMin: number, cancelled: boolean): { eligible: boolean; amount: number; reason: string } {
  if (!cancelled && delayMin < 180) {
    return { eligible: false, amount: 0, reason: `Delay of ${delayMin}min is under the 3-hour threshold for EU261 claims.` }
  }
  let base = km <= 1500 ? 250 : km <= 3500 ? 400 : 600
  const threshold = km <= 1500 ? 120 : km <= 3500 ? 180 : 240
  const reduced = !cancelled && delayMin < threshold
  const amount = reduced ? base * 0.5 : base
  const tier = km <= 1500 ? 'short-haul' : km <= 3500 ? 'medium-haul' : 'long-haul'
  return {
    eligible: true,
    amount,
    reason: cancelled
      ? `Cancelled flight on ${tier} route (${km}km) → €${amount} under EU261`
      : `${delayMin}min delay on ${tier} route${reduced ? ' (50% reduction applies)' : ''} → €${amount} under EU261`,
  }
}

export default function CalculatorPage() {
  const [km, setKm] = useState(344)
  const [delay, setDelay] = useState(240)
  const [cancelled, setCancelled] = useState(false)

  const result = calcPayout(km, delay, cancelled)

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-3">Compensation Calculator</h1>
        <p className="text-gray-500">Estimate your EU261 entitlement in seconds</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-8 space-y-6">
        {/* Route presets */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Route (or pick a preset)</label>
          <select
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            onChange={e => setKm(Number(e.target.value))}
            defaultValue=""
          >
            <option value="" disabled>Select a route preset…</option>
            {DISTANCE_PRESETS.map(p => (
              <option key={p.km} value={p.km}>{p.label} — {p.km}km</option>
            ))}
          </select>
        </div>

        {/* Distance */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Flight distance: <span className="text-blue-600 font-bold">{km} km</span>
          </label>
          <input type="range" min={100} max={12000} step={50} value={km}
            onChange={e => setKm(Number(e.target.value))}
            className="w-full accent-blue-600" />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>100 km</span><span>12,000 km</span>
          </div>
        </div>

        {/* Cancelled toggle */}
        <div className="flex items-center gap-3">
          <input type="checkbox" id="cancelled" checked={cancelled}
            onChange={e => setCancelled(e.target.checked)}
            className="w-4 h-4 accent-blue-600" />
          <label htmlFor="cancelled" className="text-sm text-gray-700">Flight was cancelled</label>
        </div>

        {/* Delay slider */}
        {!cancelled && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Arrival delay: <span className="text-blue-600 font-bold">{Math.floor(delay / 60)}h {delay % 60}m</span>
            </label>
            <input type="range" min={0} max={720} step={15} value={delay}
              onChange={e => setDelay(Number(e.target.value))}
              className="w-full accent-blue-600" />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>0 min</span><span>12 hours</span>
            </div>
          </div>
        )}

        {/* Result */}
        <div className={`rounded-xl p-6 text-center ${result.eligible ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'}`}>
          {result.eligible ? (
            <>
              <div className="text-4xl font-bold text-green-600 mb-2">€{result.amount}</div>
              <div className="text-sm text-green-700">{result.reason}</div>
              <a href="/dashboard" className="mt-4 inline-block bg-green-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition">
                Start my claim →
              </a>
            </>
          ) : (
            <>
              <div className="text-2xl font-bold text-gray-500 mb-2">Not eligible</div>
              <div className="text-sm text-gray-500">{result.reason}</div>
            </>
          )}
        </div>
      </div>

      <p className="text-center text-xs text-gray-400 mt-6">
        Estimates based on EU261/2004. Actual eligibility depends on carrier, route, and circumstances.
      </p>
    </div>
  )
}
