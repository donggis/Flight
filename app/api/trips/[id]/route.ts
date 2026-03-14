import { NextRequest, NextResponse } from 'next/server'

// GET /api/trips/:id
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params

  // TODO: replace with Prisma DB query
  const mockTrip = {
    id,
    bookingRef: 'BA4521X',
    carrier: 'British Airways',
    status: 'disrupted',
    segments: [
      {
        id: 'seg_001',
        flightNumber: 'BA308',
        origin: 'LHR',
        destination: 'CDG',
        scheduledDep: '2026-03-15T07:00:00Z',
        scheduledArr: '2026-03-15T09:15:00Z',
        actualDep: '2026-03-15T10:45:00Z',
        actualArr: '2026-03-15T13:10:00Z',
        status: 'landed',
      },
    ],
  }

  return NextResponse.json(mockTrip)
}
