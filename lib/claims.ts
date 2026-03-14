// lib/claims.ts
// ClaimCase state machine helpers

export type ClaimStatus =
  | 'draft'
  | 'ready_to_submit'
  | 'submitted'
  | 'waiting_on_airline'
  | 'approved'
  | 'rejected'
  | 'paid'
  | 'closed'

export interface AuditNote {
  timestamp: string
  action: string
  actor: string
  note: string
}

const VALID_TRANSITIONS: Record<ClaimStatus, ClaimStatus[]> = {
  draft: ['ready_to_submit', 'closed'],
  ready_to_submit: ['submitted', 'draft', 'closed'],
  submitted: ['waiting_on_airline', 'closed'],
  waiting_on_airline: ['approved', 'rejected', 'closed'],
  approved: ['paid', 'closed'],
  rejected: ['draft', 'closed'],
  paid: ['closed'],
  closed: [],
}

export function canTransition(from: ClaimStatus, to: ClaimStatus): boolean {
  return VALID_TRANSITIONS[from]?.includes(to) ?? false
}

export function makeAuditNote(action: string, actor: string, note: string): AuditNote {
  return {
    timestamp: new Date().toISOString(),
    action,
    actor,
    note,
  }
}

export function getStatusLabel(status: ClaimStatus): string {
  const labels: Record<ClaimStatus, string> = {
    draft: 'Draft',
    ready_to_submit: 'Ready to Submit',
    submitted: 'Submitted',
    waiting_on_airline: 'Waiting on Airline',
    approved: 'Approved',
    rejected: 'Rejected',
    paid: 'Paid',
    closed: 'Closed',
  }
  return labels[status]
}

export function getStatusColor(status: ClaimStatus): string {
  const colors: Record<ClaimStatus, string> = {
    draft: 'gray',
    ready_to_submit: 'blue',
    submitted: 'indigo',
    waiting_on_airline: 'yellow',
    approved: 'green',
    rejected: 'red',
    paid: 'emerald',
    closed: 'gray',
  }
  return colors[status]
}
