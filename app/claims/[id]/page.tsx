// Claim workspace — mock data

const MOCK_CLAIM = {
  id: 'claim_001',
  status: 'draft',
  amount: 250,
  trip: { bookingRef: 'BA4521X', route: 'LHR → CDG', date: '15 Mar 2026', carrier: 'British Airways' },
  eligibility: {
    rule: 'EU261/2004',
    delayMinutes: 235,
    distanceKm: 344,
    tier: 'short-haul',
    reason: 'Arrival delayed by 3h 55m on short-haul EU route',
  },
  evidence: [
    { type: 'Booking confirmation', status: 'ready', icon: '📄' },
    { type: 'Boarding pass', status: 'ready', icon: '🎫' },
    { type: 'Disruption record', status: 'ready', icon: '📡' },
  ],
  timeline: [
    { date: '15 Mar 2026, 07:15', event: 'Disruption detected', detail: 'BA308 departure delayed — gate hold' },
    { date: '15 Mar 2026, 13:15', event: 'Eligibility confirmed', detail: 'EU261 claim generated: €250' },
    { date: '15 Mar 2026, 13:20', event: 'Claim draft ready', detail: 'All evidence assembled — awaiting your review' },
  ],
}

const STATUS_COLORS: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-700',
  ready_to_submit: 'bg-blue-100 text-blue-700',
  submitted: 'bg-indigo-100 text-indigo-700',
  approved: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
  paid: 'bg-emerald-100 text-emerald-700',
}

export default function ClaimPage({ params }: { params: { id: string } }) {
  const claim = MOCK_CLAIM

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="mb-8">
        <a href="/dashboard" className="text-sm text-blue-600 hover:underline">← Back to dashboard</a>
        <div className="flex items-center justify-between mt-3">
          <h1 className="text-2xl font-bold">Claim #{claim.id}</h1>
          <span className={`text-sm font-medium px-3 py-1 rounded-full ${STATUS_COLORS[claim.status]}`}>
            {claim.status.replace('_', ' ')}
          </span>
        </div>
        <p className="text-gray-500 text-sm mt-1">{claim.trip.route} · {claim.trip.bookingRef} · {claim.trip.date}</p>
      </div>

      {/* Amount */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-green-600 font-medium">Estimated compensation</p>
          <p className="text-4xl font-bold text-green-700 mt-1">€{claim.amount}</p>
          <p className="text-sm text-green-600 mt-1">{claim.eligibility.reason}</p>
        </div>
        <div className="text-5xl">💰</div>
      </div>

      {/* Eligibility breakdown */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Eligibility Breakdown</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {[
            { label: 'Rule', value: claim.eligibility.rule },
            { label: 'Flight distance', value: `${claim.eligibility.distanceKm} km (${claim.eligibility.tier})` },
            { label: 'Delay', value: `${Math.floor(claim.eligibility.delayMinutes / 60)}h ${claim.eligibility.delayMinutes % 60}m` },
            { label: 'Carrier', value: claim.trip.carrier },
          ].map(item => (
            <div key={item.label} className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{item.label}</p>
              <p className="font-medium text-gray-800">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Evidence */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Evidence Package</h2>
        <div className="space-y-3">
          {claim.evidence.map(ev => (
            <div key={ev.type} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-xl">{ev.icon}</span>
                <span className="text-sm text-gray-700">{ev.type}</span>
              </div>
              <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">✓ ready</span>
            </div>
          ))}
        </div>
      </div>

      {/* Submit CTA */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6 flex items-center justify-between">
        <div>
          <p className="font-semibold text-blue-800">Ready to submit</p>
          <p className="text-sm text-blue-600 mt-0.5">Your claim package is complete. Review and submit to British Airways.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition">
          Submit claim →
        </button>
      </div>

      {/* Timeline */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Timeline</h2>
        <div className="space-y-4">
          {claim.timeline.map((item, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5" />
                {i < claim.timeline.length - 1 && <div className="w-px flex-1 bg-gray-200 mt-1" />}
              </div>
              <div className="pb-4">
                <p className="text-xs text-gray-400">{item.date}</p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">{item.event}</p>
                <p className="text-xs text-gray-500 mt-0.5">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
