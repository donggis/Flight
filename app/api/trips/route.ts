import { NextRequest, NextResponse } from 'next/server'

// POST /api/trips — create a new trip
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { bookingRef, carrier, userId } = body

    if (!bookingRef || !carrier || !userId) {
      return NextResponse.json({ error: 'bookingRef, carrier, and userId are required' }, { status: 400 })
    }

    // TODO: replace with Prisma once auth is wired up
    const trip = {
      id: `trip_${Date.now()}`,
      bookingRef,
      carrier,
      userId,
      status: 'upcoming',
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json(trip, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create trip' }, { status: 500 })
  }
}

// GET /api/trips — list trips (placeholder)
export async function GET() {
  return NextResponse.json({ trips: [], total: 0 })
}
