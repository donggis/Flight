// lib/disruption.ts
// DisruptionEvent state machine helpers

export type DisruptionStatus = 'detected' | 'validated' | 'actioned' | 'archived'
export type DisruptionType = 'delay' | 'cancellation' | 'diversion' | 'gate_change'
export type DisruptionSeverity = 'low' | 'medium' | 'high' | 'critical'

export interface DisruptionTransition {
  from: DisruptionStatus
  to: DisruptionStatus
  reason?: string
}

const VALID_TRANSITIONS: Record<DisruptionStatus, DisruptionStatus[]> = {
  detected: ['validated', 'archived'],
  validated: ['actioned', 'archived'],
  actioned: ['archived'],
  archived: [],
}

export function canTransition(from: DisruptionStatus, to: DisruptionStatus): boolean {
  return VALID_TRANSITIONS[from]?.includes(to) ?? false
}

export function getSeverity(delayMinutes: number): DisruptionSeverity {
  if (delayMinutes < 30) return 'low'
  if (delayMinutes < 120) return 'medium'
  if (delayMinutes < 240) return 'high'
  return 'critical'
}

export function buildDedupeKey(
  flightNumber: string,
  date: string,
  type: DisruptionType,
  origin: string,
  destination: string
): string {
  return `${flightNumber}-${date}-${type}-${origin.toLowerCase()}-${destination.toLowerCase()}`
}
