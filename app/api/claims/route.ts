import { NextRequest, NextResponse } from 'next/server'

// POST /api/claims — create a claim case
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { tripId, eligibilityOutcome } = body

    if (!tripId || !eligibilityOutcome) {
      return NextResponse.json({ error: 'tripId and eligibilityOutcome are required' }, { status: 400 })
    }

    // TODO: persist to DB
    const claim = {
      id: `claim_${Date.now()}`,
      tripId,
      status: 'draft',
      eligibilityOutcome,
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json(claim, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create claim' }, { status: 500 })
  }
}
