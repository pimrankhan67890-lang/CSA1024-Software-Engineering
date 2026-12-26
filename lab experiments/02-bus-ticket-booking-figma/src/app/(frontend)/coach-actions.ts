'use server'

import { getPayload, type JsonObject } from 'payload'
import config from '@payload-config'
import { bookingAccess } from '@/collections/CoachBookings'
import { coaches, fareFor, hasDeparted, parseBooking, tripKey, validTrip, type BookingInput, type Confirmation, type Trip } from '@/lib/coach'

function ticket(doc: { details: unknown; reference: string; total: number; operator: string; cancelledAt?: string | null }): Confirmation {
  const b = doc.details as BookingInput
  return {
    ...b.trip, reference: doc.reference, total: doc.total, operator: doc.operator, departure: coaches[b.coach].start,
    boarding: b.boarding, dropping: b.dropping, seats: b.passengers.map(p => p.seat),
    cancelled: !!doc.cancelledAt, canCancel: !doc.cancelledAt && !hasDeparted(b.trip, b.coach),
  }
}

export async function getAvailability(trip: Trip) {
  if (!validTrip(trip)) return { error: 'Choose a supported route and a valid travel date.' }
  try {
    const payload = await getPayload({ config })
    const journeys = coaches.map((_, index) => tripKey(trip, index))
    const { docs } = await payload.find({
      collection: 'coach-seat-claims', overrideAccess: false, depth: 0, pagination: false, limit: 150, select: { journey: true, seat: true },
      context: { coachAccess: bookingAccess, mode: 'availability', journeys },
    })
    return { taken: journeys.map(j => docs.filter(d => d.journey === j).map(d => d.seat)) }
  } catch {
    return { error: 'Seat availability could not be loaded. Please try searching again.' }
  }
}

export async function reserveCoach(data: unknown) {
  const details = parseBooking(data)
  if (!details) return { error: 'Check your travel date, stops, contact details, and passenger details. Women-only seats require a female passenger.' }
  try {
    const payload = await getPayload({ config })
    const doc = await payload.create({
      collection: 'coach-bookings', overrideAccess: false, depth: 0,
      context: { coachAccess: bookingAccess, mode: 'book' },
      data: {
        details: details as unknown as JsonObject,
        reference: 'assigned-by-validation',
        journey: tripKey(details.trip, details.coach),
        total: details.passengers.reduce((sum, p) => sum + fareFor(details.trip, details.coach, p.seat), 0),
        operator: coaches[details.coach].name,
      },
    })
    return { ticket: ticket(doc) }
  } catch {
    const result = await getAvailability(details.trip)
    if (result.taken?.[details.coach]?.some(seat => details.passengers.some(p => p.seat === seat))) {
      return { error: 'One or more selected seats are no longer available. Go back and choose again.', conflict: true }
    }
    return { error: 'The reservation could not be saved. Please try again.' }
  }
}

export async function lookUpCoach(value: unknown) {
  if (typeof value !== 'string' || !/^CW-[a-f0-9-]{36}$/i.test(value.trim())) return { error: 'Enter the full booking reference from your confirmation.' }
  const reference = `CW-${value.trim().slice(3).toLowerCase()}`
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'coach-bookings', overrideAccess: false, depth: 0, limit: 1,
      context: { coachAccess: bookingAccess, mode: 'lookup', reference },
    })
    return docs[0] ? { ticket: ticket(docs[0]) } : { error: 'No booking matches this reference.' }
  } catch {
    return { error: 'We could not look up the booking. Please try again.' }
  }
}

export async function cancelCoach(value: unknown) {
  if (typeof value !== 'string' || !/^CW-[a-f0-9-]{36}$/i.test(value.trim())) return { error: 'Enter the full booking reference.' }
  const reference = `CW-${value.trim().slice(3).toLowerCase()}`
  try {
    const payload = await getPayload({ config })
    const context = { coachAccess: bookingAccess, mode: 'cancel', reference }
    const { docs } = await payload.find({ collection: 'coach-bookings', overrideAccess: false, depth: 0, limit: 1, context })
    const doc = docs[0]
    if (!doc) return { error: 'No booking matches this reference.' }
    const current = ticket(doc)
    if (current.cancelled) return { ticket: current }
    if (!current.canCancel) return { error: 'This departure can no longer be cancelled.' }
    const changed = await payload.update({ collection: 'coach-bookings', id: doc.id, overrideAccess: false, context, depth: 0, data: { cancelledAt: new Date().toISOString() } })
    return { ticket: ticket(changed) }
  } catch {
    return { error: 'The booking could not be cancelled. Please try again.' }
  }
}
