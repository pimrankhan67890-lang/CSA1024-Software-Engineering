export const cities = ['Bengaluru', 'Chennai', 'Hyderabad', 'Mumbai', 'Goa', 'Pune', 'Delhi', 'Jaipur'] as const
export const routes = [
  { from: 'Bengaluru', to: 'Chennai', fare: 549, time: '6h 15m', tone: 'peach', state: 'Tamil Nadu' },
  { from: 'Mumbai', to: 'Goa', fare: 799, time: '10h 30m', tone: 'mint', state: 'Konkan coast' },
  { from: 'Delhi', to: 'Jaipur', fare: 399, time: '5h 10m', tone: 'sand', state: 'Rajasthan' },
  { from: 'Hyderabad', to: 'Bengaluru', fare: 699, time: '8h 45m', tone: 'lavender', state: 'Karnataka' },
  { from: 'Mumbai', to: 'Pune', fare: 349, time: '3h 30m', tone: 'peach', state: 'Maharashtra' },
] as const
export const coaches = [
  { name: 'InterCity SmartBus', model: 'AC Sleeper · 2+1', type: 'Sleeper', start: '22:15', time: 1335, premium: 250, rating: '4.7', features: 'Charging sockets · Blanket · Water', mark: 'I' },
  { name: 'Orange Line Travels', model: 'AC Seater · 2+2', type: 'Seater', start: '07:30', time: 450, premium: 0, rating: '4.4', features: 'Reclining seats · Charging sockets', mark: 'O' },
  { name: 'Morning Star Express', model: 'Non-AC Seater · 2+2', type: 'Seater', start: '14:10', time: 850, premium: 50, rating: '4.3', features: 'Reclining seats · Luggage storage', mark: 'M' },
  { name: 'Bluebird Nightliner', model: 'AC Sleeper · 2+1', type: 'Sleeper', start: '23:20', time: 1400, premium: 400, rating: '4.8', features: 'Reading light · Blanket · Water', mark: 'B' },
] as const
export type Trip = { from: string; to: string; date: string }
export type Passenger = { seat: string; name: string; age: number; gender: string }
export type Confirmation = { reference: string; from: string; to: string; date: string; operator: string; departure: string; boarding: string; dropping: string; seats: string[]; total: number; cancelled: boolean; canCancel: boolean }
export const genders = ['Female', 'Male', 'Non-binary', 'Prefer not to say']
export const stopNames: Record<string, string[]> = {
  Bengaluru: ['Majestic Bus Station', 'Madiwala', 'Electronic City'], Chennai: ['Koyambedu Bus Stand', 'Guindy', 'Tambaram'],
  Mumbai: ['Dadar TT Circle', 'Sion', 'Vashi'], Goa: ['Mapusa Bus Stand', 'Panaji KTC', 'Margao Bus Stand'],
  Delhi: ['Kashmiri Gate ISBT', 'Dhaula Kuan', 'Mahipalpur'], Jaipur: ['Sindhi Camp', 'Narayan Singh Circle', 'Tonk Road'],
  Hyderabad: ['MGBS', 'Lakdikapul', 'Gachibowli'], Pune: ['Swargate', 'Shivajinagar', 'Wakad'],
}
export function routeFor(from: string, to: string) {
  return routes.find(r => (r.from === from && r.to === to) || (r.from === to && r.to === from))
}
export function dateAt(offset = 0) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(Date.now() + offset * 86400000))
}
export function validTrip(t: Trip) {
  return !!t && !!routeFor(t.from, t.to) && typeof t.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(t.date) &&
    Number.isFinite(Date.parse(t.date)) && new Date(t.date).toISOString().slice(0, 10) === t.date && t.date >= dateAt() && t.date <= dateAt(90)
}
export function hasDeparted(t: Trip, index: number) {
  return Date.parse(`${t.date}T${coaches[index].start}:00+05:30`) <= Date.now()
}
export function tripKey(t: Trip, index: number) { return `${t.from}|${t.to}|${t.date}|${index}` }
export const money = (n: number) => `₹${n.toLocaleString('en-IN')}`
export const dateLabel = (date: string) => date ? new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`)) : 'Choose date'
export const clock = (n: number) => `${String(Math.floor(n / 60) % 24).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`
export function seatsFor(index: number) {
  const sleeper = coaches[index]?.type === 'Sleeper'
  return (sleeper ? ['L', 'U'] : ['S']).flatMap(deck => Array.from({ length: sleeper ? 15 : 32 }, (_, i) => ({
    id: `${deck}${i + 1}`, deck, taken: [3, 8, 14, 22].includes(i + (deck === 'U' ? 2 : 0)), women: [1, 10].includes(i),
  })))
}
export function fareFor(t: Trip, index: number, seat?: string) {
  return (routeFor(t.from, t.to)?.fare ?? 0) + coaches[index].premium + (seat?.startsWith('L') ? 70 : 0)
}
export type BookingInput = { trip: Trip; coach: number; passengers: Passenger[]; boarding: string; dropping: string; email: string; phone: string }
export function parseBooking(value: unknown): BookingInput | null {
  if (!value || typeof value !== 'object') return null
  const v = value as BookingInput
  if (!validTrip(v.trip) || !Number.isInteger(v.coach) || !coaches[v.coach] || hasDeparted(v.trip, v.coach) ||
    !stopNames[v.trip.from]?.includes(v.boarding) || !stopNames[v.trip.to]?.includes(v.dropping) ||
    typeof v.email !== 'string' || v.email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()) ||
    typeof v.phone !== 'string' || !/^\d{10}$/.test(v.phone) || !Array.isArray(v.passengers) || v.passengers.length < 1 || v.passengers.length > 6) return null
  const layout = seatsFor(v.coach)
  const selected = new Set<string>()
  for (const p of v.passengers) {
    if (!p || typeof p !== 'object' || typeof p.name !== 'string' || p.name.trim().length < 2 || p.name.length > 80 ||
      !Number.isInteger(p.age) || p.age < 1 || p.age > 120 || !genders.includes(p.gender)) return null
    const seat = layout.find(s => s.id === p.seat)
    if (!seat || seat.taken || selected.has(p.seat) || (seat.women && p.gender !== 'Female')) return null
    selected.add(p.seat)
  }
  return {
    trip: { from: v.trip.from, to: v.trip.to, date: v.trip.date }, coach: v.coach,
    boarding: v.boarding, dropping: v.dropping, email: v.email.trim().toLowerCase(), phone: v.phone,
    passengers: v.passengers.map(p => ({ seat: p.seat, name: p.name.trim(), age: p.age, gender: p.gender })),
  }
}
