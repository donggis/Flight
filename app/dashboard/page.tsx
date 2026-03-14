// Mock dashboard — replace with real DB queries once auth is set up

const MOCK_TRIPS = [
  {
    id: 'trip_001',
    bookingRef: 'BA4521X',
    carrier: 'British Airways',
    route: 'LHR → CDG',
    date: '15 Mar 2026',
    status: 'disrupted',
    claimAmount: 250,
  },
  {
    id: 'trip_002',
    bookingRef: 'LH7234A',
    carrier: 'Lufthansa',
    route: 'FRA → JFK',
    date: '22 Mar 2026',
    status: 'upcoming',
    claimAmount: null,
  },
]

const STATUS_STYLES: Record<string, string> = {
  disrupted: 'bg-red-50 text-red-700 border-red-200',
  upcoming: 'bg-blue-50 text-blue-700 border-blue-200',
  completed: 'bg-gray-50 text-gray-600 border-gray-200',
}

export default function DashboardPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">My Trips</h1>
          <p className="text-gray-500 text-sm mt-1">Active disruptions and monitored flights</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
          + Add trip
        </button>
      </div>

      {/* Alert banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
        <span className="text-xl">⚠️</span>
        <div>
          <p className="font-medium text-amber-800">1 disruption requires your attention</p>
          <p className="text-sm text-amber-600 mt-1">BA308 was delayed 3h 55m — you may be eligible for €250 in compensation.</p>
        </div>
      </div>

      {/* Trip list */}
      <div className="space-y-4">
        {MOCK_TRIPS.map(trip => (
          <a key={trip.id} href={`/trips/${trip.id}`}
            className="block bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-sm transition">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg">✈</div>
                <div>
                  <div className="font-semibold text-gray-900">{trip.route}</div>
                  <div className="text-sm text-gray-500">{trip.carrier} · {trip.bookingRef} · {trip.date}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {trip.claimAmount && (
                  <span className="text-green-600 font-semibold text-sm">€{trip.claimAmount} eligible</span>
                )}
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${STATUS_STYLES[trip.status]}`}>
                  {trip.status}
                </span>
                <span className="text-gray-400">→</span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Empty state (shown when no trips) */}
      {MOCK_TRIPS.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <div className="text-5xl mb-4">✈</div>
          <p className="font-medium">No trips yet</p>
          <p className="text-sm mt-1">Add a booking reference to start monitoring your flights</p>
          <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
            Add your first trip
          </button>
        </div>
      )}
    </div>
  )
}
