import { NextRequest, NextResponse } from 'next/server'

// GET /api/claims/:id
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  // TODO: fetch from DB
  const mockClaim = {
    id: params.id,
    tripId: 'trip_001',
    status: 'draft',
    eligibilityOutcome: {
      eligible: true,
      amount: 250,
      rule: 'EU261',
      reason: 'Arrival delayed by 3h 55m on short-haul EU route',
      delayMinutes: 235,
      distanceKm: 344,
    },
    filingStatus: null,
    payoutAmount: null,
    auditNotes: [
      {
        timestamp: '2026-03-15T13:20:00Z',
        action: 'eligibility_check',
        actor: 'system',
        note: 'EU261 eligibility confirmed',
      },
    ],
    createdAt: '2026-03-15T13:20:00Z',
  }

  return NextResponse.json(mockClaim)
}

// PATCH /api/claims/:id — update claim status
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await req.json()
    const { status } = body

    const validStatuses = ['draft', 'ready_to_submit', 'submitted', 'waiting_on_airline', 'approved', 'rejected', 'paid', 'closed']
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: `Invalid status: ${status}` }, { status: 400 })
    }

    // TODO: validate state transition + persist to DB
    return NextResponse.json({ id: params.id, status, updatedAt: new Date().toISOString() })
  } catch {
    return NextResponse.json({ error: 'Failed to update claim' }, { status: 500 })
  }
}
