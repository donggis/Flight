import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Reroute database...')

  // Users
  const alice = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: {
      email: 'alice@example.com',
      name: 'Alice Chen',
      role: 'traveler',
      locale: 'en',
      profile: {
        create: {
          loyaltyPrograms: JSON.stringify([
            { carrier: 'BA', number: 'BA123456', tier: 'Silver' },
            { carrier: 'LH', number: 'LH789012', tier: 'Bronze' },
          ]),
          seatPreference: 'aisle',
          cabin: 'economy',
          maxStops: 1,
          preferredAirports: JSON.stringify(['LHR', 'LGW']),
          connectionToleranceMin: 75,
        },
      },
    },
  })

  const bob = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: {
      email: 'bob@example.com',
      name: 'Bob Müller',
      role: 'traveler',
      locale: 'de',
      profile: {
        create: {
          loyaltyPrograms: JSON.stringify([
            { carrier: 'LH', number: 'LH456789', tier: 'Gold' },
          ]),
          seatPreference: 'window',
          cabin: 'business',
          maxStops: 0,
          preferredAirports: JSON.stringify(['FRA', 'MUC']),
          connectionToleranceMin: 45,
        },
      },
    },
  })

  // EU261 Compensation Rules
  await prisma.compensationRule.createMany({
    skipDuplicates: true,
    data: [
      {
        region: 'EU',
        carrierScope: '[]',
        minDelayMin: 180,
        maxPayoutEur: 250,
        formula: JSON.stringify({
          tiers: [
            { maxDistanceKm: 1500, payoutEur: 250 },
            { maxDistanceKm: 3500, payoutEur: 400 },
            { maxDistanceKm: null, payoutEur: 600 },
          ],
          reductionAt50PctIfArrivalDelayUnder: {
            shortHaul: 120,
            mediumHaul: 180,
            longHaul: 240,
          },
        }),
        exclusions: JSON.stringify([
          'extraordinary_circumstances',
          'informed_more_than_14_days',
          'rerouted_with_minor_delay',
        ]),
      },
    ],
  })

  // Disrupted trip: London → Paris, delayed 4h
  const depTime = new Date('2026-03-15T07:00:00Z')
  const arrTime = new Date('2026-03-15T08:15:00Z')
  const actualDep = new Date('2026-03-15T10:45:00Z')
  const actualArr = new Date('2026-03-15T12:10:00Z')

  const trip = await prisma.trip.create({
    data: {
      userId: alice.id,
      bookingRef: 'BA4521X',
      carrier: 'British Airways',
      status: 'disrupted',
      segments: {
        create: {
          flightNumber: 'BA308',
          operatingCarrier: 'BA',
          origin: 'LHR',
          destination: 'CDG',
          scheduledDep: depTime,
          scheduledArr: arrTime,
          actualDep,
          actualArr,
          status: 'landed',
          disruptions: {
            create: {
              type: 'delay',
              severity: 'high',
              source: 'polling',
              dedupeKey: 'BA308-2026-03-15-delay-lhr-cdg',
              rawPayload: JSON.stringify({
                delayMinutes: 235,
                reason: 'Late inbound aircraft',
                reportedAt: '2026-03-15T06:30:00Z',
              }),
              status: 'validated',
            },
          },
        },
      },
    },
    include: { segments: true },
  })

  // Claim case for the disrupted trip
  await prisma.claimCase.create({
    data: {
      tripId: trip.id,
      status: 'draft',
      eligibilityOutcome: JSON.stringify({
        eligible: true,
        amount: 250,
        rule: 'EU261',
        reason: 'Flight delayed more than 3 hours on short-haul EU route',
        delayMinutes: 235,
        distanceKm: 344,
      }),
      auditNotes: JSON.stringify([
        {
          timestamp: new Date().toISOString(),
          action: 'eligibility_check',
          actor: 'system',
          note: 'EU261 eligibility confirmed: LHR→CDG (344km), delay 235min > 180min threshold',
        },
      ]),
    },
  })

  // Rebooking options
  await prisma.rebookingOption.createMany({
    data: [
      {
        tripId: trip.id,
        itinerary: JSON.stringify([
          {
            flightNumber: 'BA314',
            carrier: 'BA',
            origin: 'LHR',
            destination: 'CDG',
            dep: '2026-03-15T14:00:00Z',
            arr: '2026-03-15T16:15:00Z',
          },
        ]),
        score: 0.92,
        explanation: 'Same carrier, direct flight, departs in 3h — best match for your preferences',
        fareDelta: 0,
        riskIndicators: '[]',
      },
      {
        tripId: trip.id,
        itinerary: JSON.stringify([
          {
            flightNumber: 'EZY8423',
            carrier: 'easyJet',
            origin: 'LGW',
            destination: 'CDG',
            dep: '2026-03-15T12:30:00Z',
            arr: '2026-03-15T15:00:00Z',
          },
        ]),
        score: 0.71,
        explanation: 'Earlier departure from LGW (not preferred airport), different carrier',
        fareDelta: -45,
        riskIndicators: '["non_preferred_airport"]',
      },
      {
        tripId: trip.id,
        itinerary: JSON.stringify([
          {
            flightNumber: 'AF1681',
            carrier: 'Air France',
            origin: 'LHR',
            destination: 'CDG',
            dep: '2026-03-15T18:00:00Z',
            arr: '2026-03-15T20:10:00Z',
          },
        ]),
        score: 0.55,
        explanation: 'Later arrival, different carrier — consider only if others are full',
        fareDelta: 12,
        riskIndicators: '["late_arrival"]',
      },
    ],
  })

  console.log('✅ Seed complete!')
  console.log(`   👤 Users: alice@example.com, bob@example.com`)
  console.log(`   ✈️  Trip: BA308 LHR→CDG (delayed 235min)`)
  console.log(`   📋 Claim: EU261 €250 eligible`)
  console.log(`   🔄 Rebooking: 3 options seeded`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
