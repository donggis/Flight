// lib/rebooking.ts
// Rebooking option scoring — explainable ranking

export interface TravelerPreferences {
  seatPreference: string
  cabin: string
  maxStops: number
  preferredAirports: string[]
  connectionToleranceMin: number
}

export interface Itinerary {
  flightNumber: string
  carrier: string
  origin: string
  destination: string
  dep: string
  arr: string
  stops?: number
}

export interface ScoredOption {
  itinerary: Itinerary[]
  score: number // 0-1
  explanation: string
  fareDelta: number
  riskIndicators: string[]
}

export function scoreRebookingOption(
  itinerary: Itinerary[],
  prefs: TravelerPreferences,
  fareDelta: number
): ScoredOption {
  let score = 1.0
  const riskIndicators: string[] = []
  const reasons: string[] = []

  const firstLeg = itinerary[0]
  const lastLeg = itinerary[itinerary.length - 1]

  // Preferred airport bonus
  if (prefs.preferredAirports.includes(firstLeg.origin)) {
    reasons.push('departs from your preferred airport')
  } else {
    score -= 0.15
    riskIndicators.push('non_preferred_airport')
  }

  // Stop count
  const stops = itinerary.length - 1
  if (stops > prefs.maxStops) {
    score -= 0.2 * (stops - prefs.maxStops)
    riskIndicators.push('exceeds_max_stops')
  }

  // Connection time check (for multi-leg)
  for (let i = 0; i < itinerary.length - 1; i++) {
    const arr = new Date(itinerary[i].arr)
    const dep = new Date(itinerary[i + 1].dep)
    const connectionMin = (dep.getTime() - arr.getTime()) / 60000
    if (connectionMin < prefs.connectionToleranceMin) {
      score -= 0.25
      riskIndicators.push('tight_connection')
    }
  }

  // Fare penalty
  if (fareDelta > 50) score -= 0.1
  if (fareDelta < 0) reasons.push(`saves €${Math.abs(fareDelta)}`)

  score = Math.max(0, Math.min(1, score))

  const explanation = reasons.length > 0
    ? reasons.join(', ') + (riskIndicators.length > 0 ? `; risks: ${riskIndicators.join(', ')}` : '')
    : riskIndicators.length > 0
    ? `Risks: ${riskIndicators.join(', ')}`
    : 'Good match for your preferences'

  return {
    itinerary,
    score: parseFloat(score.toFixed(2)),
    explanation,
    fareDelta,
    riskIndicators,
  }
}
