import { NextRequest, NextResponse } from 'next/server'
import { evaluateEU261 } from '@/lib/compensation'

// POST /api/trips/:id/evaluate-compensation
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await req.json()
    const {
      origin,
      destination,
      carrier,
      scheduledDep,
      actualArr,
      distanceKm,
      cancelled = false,
    } = body

    if (!origin || !destination || !carrier || !scheduledDep || !actualArr || !distanceKm) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const result = evaluateEU261({
      origin,
      destination,
      carrier,
      scheduledDep: new Date(scheduledDep),
      actualArr: new Date(actualArr),
      distanceKm,
      cancelled,
    })

    // TODO: persist ClaimCase to DB if eligible

    return NextResponse.json({
      tripId: params.id,
      ...result,
      evaluatedAt: new Date().toISOString(),
    })
  } catch (err) {
    return NextResponse.json({ error: 'Evaluation failed' }, { status: 500 })
  }
}
