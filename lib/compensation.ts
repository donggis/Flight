// lib/compensation.ts
// Pure EU261 eligibility logic — no DB calls, no HTTP, fully testable

export type Region = 'EU' | 'UK' | 'US'

export interface FlightInfo {
  origin: string
  destination: string
  carrier: string
  scheduledDep: Date
  actualArr: Date
  cancelled?: boolean
  distanceKm: number
}

export interface EligibilityResult {
  eligible: boolean
  amount: number // EUR
  rule: string
  reason: string
  delayMinutes: number
  distanceKm: number
  tier: 'short' | 'medium' | 'long' | 'none'
}

const EU_MEMBER_STATES = new Set([
  'AT','BE','BG','CY','CZ','DE','DK','EE','ES','FI','FR','GR','HR',
  'HU','IE','IT','LT','LU','LV','MT','NL','PL','PT','RO','SE','SI','SK',
  // EEA
  'IS','LI','NO',
])

export function isEU261Applicable(origin: string, destination: string, carrier: string): boolean {
  const depEU = EU_MEMBER_STATES.has(origin)
  const arrEU = EU_MEMBER_STATES.has(destination)
  const euCarrier = EU_MEMBER_STATES.has(carrier.slice(0, 2).toUpperCase())
  // EU261 applies: departure from EU, OR arrival in EU on EU carrier
  return depEU || (arrEU && euCarrier)
}

export function getDelayMinutes(scheduledArr: Date, actualArr: Date): number {
  return Math.max(0, Math.floor((actualArr.getTime() - scheduledArr.getTime()) / 60000))
}

export function getDistanceTier(distanceKm: number): 'short' | 'medium' | 'long' {
  if (distanceKm <= 1500) return 'short'
  if (distanceKm <= 3500) return 'medium'
  return 'long'
}

export function getEU261Payout(distanceKm: number, delayMinutes: number): number {
  const tier = getDistanceTier(distanceKm)

  const basePayout: Record<string, number> = {
    short: 250,
    medium: 400,
    long: 600,
  }

  const reductionThreshold: Record<string, number> = {
    short: 120,
    medium: 180,
    long: 240,
  }

  const base = basePayout[tier]
  const threshold = reductionThreshold[tier]

  // 50% reduction if delay is under the threshold for that tier
  if (delayMinutes < threshold) return base * 0.5
  return base
}

export function evaluateEU261(flight: FlightInfo): EligibilityResult {
  const { origin, destination, carrier, scheduledDep, actualArr, cancelled, distanceKm } = flight

  // Use scheduled arrival as baseline (derive from scheduledDep + typical flight time)
  const scheduledArr = new Date(scheduledDep.getTime() + (distanceKm / 800) * 3600000)
  const delayMinutes = cancelled ? 999 : getDelayMinutes(scheduledArr, actualArr)
  const tier = getDistanceTier(distanceKm)

  if (!isEU261Applicable(origin, destination, carrier)) {
    return {
      eligible: false,
      amount: 0,
      rule: 'EU261',
      reason: 'Route or carrier not covered by EU261/2004',
      delayMinutes,
      distanceKm,
      tier: 'none',
    }
  }

  if (!cancelled && delayMinutes < 180) {
    return {
      eligible: false,
      amount: 0,
      rule: 'EU261',
      reason: `Delay of ${delayMinutes} minutes is under the 3-hour threshold`,
      delayMinutes,
      distanceKm,
      tier,
    }
  }

  const amount = getEU261Payout(distanceKm, delayMinutes)

  return {
    eligible: true,
    amount,
    rule: 'EU261',
    reason: cancelled
      ? `Flight cancelled — entitled to €${amount} under EU261`
      : `Arrival delayed by ${delayMinutes} minutes (${Math.floor(delayMinutes / 60)}h ${delayMinutes % 60}m) on ${tier}-haul route — entitled to €${amount}`,
    delayMinutes,
    distanceKm,
    tier,
  }
}
