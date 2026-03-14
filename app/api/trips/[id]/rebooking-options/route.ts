import { NextRequest, NextResponse } from 'next/server'

// GET /api/trips/:id/rebooking-options
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  // TODO: fetch from DB + re-rank using lib/rebooking.ts with user preferences

  const mockOptions = [
    {
      id: 'rebook_001',
      flightNumber: 'BA314',
      carrier: 'BA',
      origin: 'LHR',
      destination: 'CDG',
      dep: '2026-03-15T14:00:00Z',
      arr: '2026-03-15T16:15:00Z',
      score: 0.92,
      explanation: 'Same carrier, direct flight, departs in 3h — best match for your preferences',
      fareDelta: 0,
      riskIndicators: [],
    },
    {
      id: 'rebook_002',
      flightNumber: 'EZY8423',
      carrier: 'easyJet',
      origin: 'LGW',
      destination: 'CDG',
      dep: '2026-03-15T12:30:00Z',
      arr: '2026-03-15T15:00:00Z',
      score: 0.71,
      explanation: 'Earlier departure from LGW (not preferred airport), different carrier',
      fareDelta: -45,
      riskIndicators: ['non_preferred_airport'],
    },
  ]

  return NextResponse.json({ tripId: params.id, options: mockOptions })
}
