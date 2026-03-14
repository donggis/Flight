// Trip detail page — mock data, replace with DB query

const MOCK_TRIP = {
  id: 'trip_001',
  bookingRef: 'BA4521X',
  carrier: 'British Airways',
  status: 'disrupted',
  segments: [
    {
      flightNumber: 'BA308',
      origin: 'LHR',
      destination: 'CDG',
      scheduledDep: '07:00',
      scheduledArr: '09:15',
      actualDep: '10:45',
      actualArr: '13:10',
      status: 'landed',
      delayMin: 235,
    },
  ],
  claim: {
    id: 'claim_001',
    status: 'draft',
    amount: 250,
  },
  rebookingOptions: [
    { flightNumber: 'BA314', dep: '14:00', arr: '16:15', score: 0.92, explanation: 'Same carrier, direct, departs in 3h' },
    { flightNumber: 'EZY8423', dep: '12:30', arr: '15:00', score: 0.71, explanation: 'Earlier departure from LGW (non-preferred)' },
  ],
}

const STATUS_DOT: Record<string, string> = {
  landed: 'bg-green-500',
  delayed: 'bg-amber-500',
  cancelled: 'bg-red-500',
  scheduled: 'bg-blue-500',
}

export default function TripDetailPage({ params }: { params: { id: string } }) {
  const trip = MOCK_TRIP // TODO: fetch by params.id

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="mb-8">
        <a href="/dashboard" className="text-sm text-blue-600 hover:underline">← Back to dashboard</a>
        <h1 className="text-2xl font-bold mt-3">{trip.segments[0].origin} → {trip.segments[0].destination}</h1>
        <p className="text-gray-500 text-sm">{trip.carrier} · {trip.bookingRef}</p>
      </div>

      {/* Disruption alert */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-5 mb-6">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🚨</span>
          <div>
            <p className="font-semibold text-red-800">Flight delayed 3h 55m</p>
            <p className="text-sm text-red-600 mt-1">
              BA308 departed at 10:45 (scheduled 07:00). Arrived 13:10 (scheduled 09:15).
            </p>
            <p className="text-sm text-red-700 font-medium mt-2">
              You are likely eligible for <strong>€250 compensation</strong> under EU261/2004.
            </p>
          </div>
        </div>
      </div>

      {/* Flight timeline */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Flight Timeline</h2>
        {trip.segments.map(seg => (
          <div key={seg.flightNumber} className="flex items-center gap-4">
            <div className="flex flex-col items-center">
              <div className={`w-3 h-3 rounded-full ${STATUS_DOT[seg.status]}`} />
              <div className="w-px h-8 bg-gray-200 mt-1" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="font-medium">{seg.flightNumber} · {seg.origin} → {seg.destination}</span>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{seg.status}</span>
              </div>
              <div className="text-sm text-gray-500 mt-1">
                Scheduled: {seg.scheduledDep} – {seg.scheduledArr} ·
                Actual: <span className="text-red-600">{seg.actualDep} – {seg.actualArr}</span>
                {seg.delayMin > 0 && <span className="text-red-600 font-medium"> (+{Math.floor(seg.delayMin / 60)}h {seg.delayMin % 60}m)</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Claim CTA */}
      {trip.claim && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-6 flex items-center justify-between">
          <div>
            <p className="font-semibold text-green-800">Claim ready — €{trip.claim.amount}</p>
            <p className="text-sm text-green-600 mt-0.5">Your claim package has been prepared. Review and submit.</p>
          </div>
          <a href={`/claims/${trip.claim.id}`}
            className="bg-green-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition whitespace-nowrap">
            Review claim →
          </a>
        </div>
      )}

      {/* Rebooking options */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Alternative Flights</h2>
        <div className="space-y-3">
          {trip.rebookingOptions.map((opt, i) => (
            <div key={opt.flightNumber}
              className={`flex items-center justify-between p-4 rounded-lg border ${i === 0 ? 'border-blue-200 bg-blue-50' : 'border-gray-200'}`}>
              <div>
                <div className="font-medium text-sm">{opt.flightNumber} · {opt.dep} → {opt.arr}</div>
                <div className="text-xs text-gray-500 mt-0.5">{opt.explanation}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-gray-400">Score: {(opt.score * 100).toFixed(0)}%</span>
                <button className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition">
                  Select
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
