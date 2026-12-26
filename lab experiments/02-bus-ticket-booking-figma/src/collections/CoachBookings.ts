import { randomUUID } from 'node:crypto'
import { APIError, type CollectionConfig } from 'payload'
import { coaches, fareFor, hasDeparted, parseBooking, tripKey, type BookingInput } from '../lib/coach'

// Payload can hold the active config across separate Next route bundles and HMR.
export const bookingAccess = Symbol.for('coachway.internal.booking-access')
const isInternal = (context: Record<string, unknown> | undefined, mode: string) => context?.coachAccess === bookingAccess && context?.mode === mode
type AdminCheck = (args: { req: { user?: { collection?: string } | null } }) => boolean
const admin: AdminCheck = ({ req }) => req.user?.collection === 'admins'

export const CoachBookings: CollectionConfig = {
  slug: 'coach-bookings',
  admin: { group: 'Bus operations', useAsTitle: 'reference', defaultColumns: ['reference', 'journey', 'total', 'createdAt'] },
  access: {
    create: ({ req }) => isInternal(req.context, 'book'),
    read: ({ req }) => admin({ req }) || ((isInternal(req.context, 'lookup') || isInternal(req.context, 'cancel')) && { reference: { equals: req.context.reference } }),
    update: ({ req }) => isInternal(req.context, 'cancel') && { reference: { equals: req.context.reference } },
    delete: () => false,
  },
  hooks: {
    beforeValidate: [({ data, operation }) => {
      if (operation !== 'create') return data
      const input = parseBooking(data?.details)
      if (!input) throw new APIError('Invalid booking details.', 400)
      return { details: input, reference: `CW-${randomUUID()}`, journey: tripKey(input.trip, input.coach),
        total: input.passengers.reduce((sum, p) => sum + fareFor(input.trip, input.coach, p.seat), 0), operator: coaches[input.coach].name }
    }],
    beforeChange: [({ data, operation, originalDoc }) => {
      if (operation !== 'update') return data
      const old = originalDoc?.details as BookingInput | undefined
      if (!old || hasDeparted(old.trip, old.coach)) throw new APIError('This departure can no longer be cancelled.', 400)
      return { ...data, cancelledAt: originalDoc.cancelledAt ?? new Date().toISOString() }
    }],
    afterChange: [async ({ doc, req, operation, previousDoc }) => {
      if (operation === 'update' && doc.cancelledAt && !previousDoc?.cancelledAt) {
        const { docs: claims } = await req.payload.find({
          collection: 'coach-seat-claims', overrideAccess: true, req, depth: 0, limit: 6,
          where: { booking: { equals: doc.id } },
        })
        for (const claim of claims) {
          await req.payload.delete({ collection: 'coach-seat-claims', overrideAccess: true, req, id: claim.id, depth: 0 })
        }
      }
      if (operation !== 'create') return doc
      const input = doc.details as BookingInput
      for (const { seat } of [...input.passengers].sort((a, b) => a.seat.localeCompare(b.seat))) {
        await req.payload.create({
          collection: 'coach-seat-claims', req, overrideAccess: true,
          data: { key: `${doc.journey}|${seat}`, journey: doc.journey, seat, booking: doc.id },
        })
      }
      return doc
    }],
  },
  fields: [
    { name: 'reference', type: 'text', unique: true, required: true, admin: { readOnly: true } },
    { name: 'journey', type: 'text', required: true, index: true },
    { name: 'operator', type: 'text', required: true },
    { name: 'total', type: 'number', required: true, min: 0 },
    { name: 'details', type: 'json', required: true },
    { name: 'cancelledAt', type: 'date', admin: { readOnly: true } },
  ],
}

export const CoachSeatClaims: CollectionConfig = {
  slug: 'coach-seat-claims',
  admin: { group: 'Bus operations', useAsTitle: 'key' },
  access: {
    read: ({ req }) => admin({ req }) || (isInternal(req.context, 'availability') && { journey: { in: req.context.journeys } }),
    create: () => false, update: () => false, delete: () => false,
  },
  fields: [
    { name: 'key', type: 'text', required: true, unique: true },
    { name: 'journey', type: 'text', required: true, index: true },
    { name: 'seat', type: 'text', required: true },
    { name: 'booking', type: 'relationship', relationTo: 'coach-bookings', required: true },
  ],
}
