'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { cancelCoach, getAvailability, lookUpCoach, reserveCoach } from './coach-actions'
import { cities, routes, coaches, genders, stopNames, routeFor, dateAt, dateLabel, clock, fareFor, money, seatsFor, hasDeparted, type Confirmation, type Trip } from '@/lib/coach'

const icons: Record<string, ReactNode> = {
  bus: <><rect x="4" y="3" width="16" height="16" rx="4"/><path d="M4 11h16M7 19v2m10-2v2M8 15h.01M16 15h.01M9 6h6"/></>,
  pin: <><path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/></>,
  swap: <path d="M4 8h15m-4-4 4 4-4 4m5 4H5m4-4-4 4 4 4"/>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  ticket: <><path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6V7Z"/><path d="M14 8v1m0 3v1m0 3v1"/></>,
  help: <><circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3h.01"/></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></>,
  seat: <><path d="M6 4h4a2 2 0 0 1 2 2v7h5a2 2 0 0 1 2 2v2H8a2 2 0 0 1-2-2V4ZM8 17l-1 4m10-4 1 4"/></>,
  sparkle: <><path d="M12 2c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10Z"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>,
  x: <path d="m6 6 12 12M18 6 6 18"/>,
  check: <path d="m5 12 4 4L19 6"/>,
}
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{icons[name]}</svg>
}
const shell = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-coral px-5 py-2.5 text-sm font-extrabold text-ink hover:bg-[#f39577] disabled:cursor-not-allowed disabled:bg-line disabled:text-muted'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-sm font-extrabold text-forest hover:bg-[#edf3ef]'
const field = 'mt-1.5 min-h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink'
const eyebrow = 'text-xs font-extrabold uppercase tracking-[.18em]'

function Landmark({ tone }: { tone: string }) {
  return <svg viewBox="0 0 260 110" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true" fill="none">
    <circle cx="205" cy="37" r="22" fill="currentColor" opacity=".09"/>
    <path d="M0 89q35-23 62-9t44 3q38-25 76-3t78-1M0 101h260M165 63l8-4 8 4m-41-20 6-3 6 3M15 57l9-3 9 3" stroke="currentColor" strokeOpacity=".2"/>
    <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {tone === 'peach' ? <path d="M70 96h124m-115 0V83h16V71h18V58h8V46h8V34h9V22h4v12h9v12h8v12h8v13h18v12h8v13M95 83h90m-72-12h54m-46-13h38m-30-12h22m-13-12h4m-12 62V82q10-14 20 0v14m-49-4v-5m11 5v-5m57 5v-5m10 5v-5m-45-19v-6m9 6v-6m-2-38v-6" /> :
        tone === 'mint' ? <path d="M4 99q14-5 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0M113 90h55l-8 7h-38l-9-7Zm24-5V48l-19 37h19Zm4-27 22 27h-22V58ZM43 96q8-18 9-46m-6 46q9-18 10-46m-3 0Q42 31 24 44q15-4 29 6Zm0 0q-16 1-25 19 14-11 25-19Zm0 0q-1-20 18-26-12 10-18 26Zm0 0q15-13 28 1-14-4-28-1Zm0 0q19 1 24 16-10-8-24-16Z" /> :
        tone === 'sand' ? <path d="M69 96h125m-117 0V68h15V54h15V42h12V29h12V18h4v11h12v13h12v12h15v14h13v28M92 68h82m-67-14h52m-40-12h28m-16-13h4M95 96V82q5-10 10 0v14m10 0V80q6-10 12 0v16m11 0V80q6-10 12 0v16m10 0V82q5-10 10 0v14m-51-31v-6m14 6v-6m14 6v-6m-14-9v-5" /> :
        <path d="M69 96h123M90 96V67h80v29m-65-29V55h50v12m-43-12V44h36v11m-20-11V27m-8 69V81q10-18 20 0v15M77 96V53h13v43m-16-43h19l-9-12-10 12Zm96 43V53h13v43m-16-43h19l-9-12-10 12ZM84 41v-8m93 8v-8m-72 46v7m50-7v7" />}
    </g>
  </svg>
}

function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current
    const trigger = document.activeElement
    el?.showModal()
    return () => { el?.close(); if (trigger instanceof HTMLElement) trigger.focus() }
  }, [])
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={e => { e.preventDefault(); close() }} className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[760px] overflow-y-auto rounded-3xl border border-line bg-paper text-ink shadow-2xl backdrop:bg-[#142a23]/65">
    <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-white px-5 py-3 sm:px-7">
      <h2 id="dialog-title" className="font-display text-xl font-extrabold sm:text-2xl">{title}</h2>
      <button className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-paper" type="button" onClick={close} aria-label="Close dialog"><Icon name="x" /></button>
    </div>
    <div className="p-5 sm:p-7">{children}</div>
  </dialog>
}

function Ticket({ ticket }: { ticket: Confirmation }) {
  function download() {
    const text = `COACHWAY • DEMO RESERVATION — NOT VALID FOR TRAVEL\n${ticket.reference}\n${ticket.from} → ${ticket.to} • ${dateLabel(ticket.date)} at ${ticket.departure}\n${ticket.operator}\nBoarding: ${ticket.boarding}\nDrop-off: ${ticket.dropping}\nSeats: ${ticket.seats.join(', ')}\nDemo fare: ${money(ticket.total)}. No payment taken.`
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
    const link = document.createElement('a')
    link.href = url; link.download = `${ticket.reference}.txt`; link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <div className="rounded-2xl border border-line bg-white p-5">
    <p className={`${eyebrow} ${ticket.cancelled ? 'text-[#9d452e]' : 'text-forest'}`}>{ticket.cancelled ? 'Cancelled · Seats released' : 'Demo reservation · Not valid for travel'}</p>
    <h3 className="mt-2 font-display text-2xl font-extrabold">{ticket.from} → {ticket.to}</h3>
    <p className="mt-2 text-sm text-muted">{dateLabel(ticket.date)} · {ticket.departure} · {ticket.operator}</p>
    <p className="mt-3 text-sm">Board at <b>{ticket.boarding}</b> · Drop at <b>{ticket.dropping}</b></p>
    <p className="mt-2 text-sm">Seats <b>{ticket.seats.join(', ')}</b> · Demo fare <b>{money(ticket.total)}</b></p>
    <div className="my-4 border-t border-dashed border-line pt-4"><p className="text-sm text-muted">Save your booking reference to find your trip later.</p><p className="mt-1 font-mono text-sm font-bold break-all">{ticket.reference}</p></div>
    {!ticket.cancelled && <button className={secondary} onClick={download}><Icon name="ticket" size={18}/> Download confirmation</button>}
  </div>
}

export default function Coachway() {
  const [form, setForm] = useState<Trip>({ from: 'Bengaluru', to: 'Chennai', date: '' })
  const [today, setToday] = useState('')
  const [latest, setLatest] = useState('')
  const [trip, setTrip] = useState<Trip | null>(null)
  const [taken, setTaken] = useState<string[][]>([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState('')
  const [filter, setFilter] = useState('All buses')
  const [sort, setSort] = useState('Recommended')
  const [allRoutes, setAllRoutes] = useState(false)
  const [hero, setHero] = useState(true)
  const [modal, setModal] = useState<'booking' | 'trips' | 'help' | null>(null)
  const [operator, setOperator] = useState(0)
  const [step, setStep] = useState(0)
  const [deck, setDeck] = useState('L')
  const [selected, setSelected] = useState<string[]>([])
  const [details, setDetails] = useState<Record<string, { name: string; age: string; gender: string }>>({})
  const [boarding, setBoarding] = useState('')
  const [dropping, setDropping] = useState('')
  const [contact, setContact] = useState({ email: '', phone: '' })
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const [reference, setReference] = useState('')
  const [ticket, setTicket] = useState<Confirmation | null>(null)
  const [cancelReview, setCancelReview] = useState(false)
  const resultRef = useRef<HTMLElement>(null)
  const stepRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    setToday(dateAt()); setLatest(dateAt(90)); setForm(f => ({ ...f, date: dateAt(1) }))
  }, [])
  useEffect(() => { if (modal === 'booking') stepRef.current?.focus() }, [step, modal])

  async function search(next: Trip) {
    if (searching) return
    setSearchError('')
    if (next.from === next.to) { setSearchError('Choose two different cities.'); return }
    if (!routeFor(next.from, next.to)) { setSearchError('No sample coaches on this route. Try one of the popular routes below.'); return }
    if (!next.date || next.date < dateAt() || next.date > dateAt(90)) { setSearchError('Choose a travel date within the next 90 days.'); return }
    setForm(next); setSearching(true); setTrip(next); setTaken([]); setFilter('All buses'); setSort('Recommended')
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ block: 'start' }))
    try {
      const result = await getAvailability(next)
      if (result.taken) setTaken(result.taken)
      else setSearchError(result.error ?? 'Could not load availability.')
    } catch { setSearchError('Could not load availability. Please try again.') }
    finally { setSearching(false) }
  }
  function openBooking(index: number) {
    setOperator(index); setStep(0); setSelected([]); setDetails({}); setContact({ email: '', phone: '' })
    setBoarding(''); setDropping(''); setDeck('L'); setError(''); setTicket(null); setModal('booking')
  }
  function openInfo(kind: 'trips' | 'help') { setError(''); setTicket(null); setCancelReview(false); setModal(kind) }
  function dismiss() { if (!pending) setModal(null) }
  async function confirm() {
    if (!trip || pending) return
    setPending(true); setError('')
    try {
      const result = await reserveCoach({ trip, coach: operator, boarding, dropping, ...contact, passengers: selected.map(seat => ({ seat, name: details[seat].name, age: Number(details[seat].age), gender: details[seat].gender })) })
      if (result.ticket) {
        setTicket(result.ticket); setReference(result.ticket.reference); setStep(3)
        setTaken(previous => previous.map((list, index) => index === operator ? [...new Set([...list, ...selected])] : list))
      } else {
        setError(result.error ?? 'Could not save the booking.')
        if (result.conflict) {
          const updated = await getAvailability(trip)
          if (updated.taken) { setTaken(updated.taken); setSelected(picks => picks.filter(s => !updated.taken[operator].includes(s))) }
          setStep(0)
        }
      }
    } catch { setError('Could not save the booking. Please try again.') }
    finally { setPending(false) }
  }
  async function lookup(e: FormEvent) {
    e.preventDefault(); setError(''); setPending(true); setTicket(null); setCancelReview(false)
    try {
      const result = await lookUpCoach(reference)
      if (result.ticket) setTicket(result.ticket)
      else setError(result.error ?? 'Booking not found.')
    } catch { setError('Lookup failed. Please try again.') }
    finally { setPending(false) }
  }
  async function cancelTrip() {
    if (!ticket || pending) return
    setPending(true); setError('')
    try {
      const result = await cancelCoach(ticket.reference)
      if (result.ticket) {
        setTicket(result.ticket); setCancelReview(false)
        if (trip) {
          const availability = await getAvailability(trip)
          if (availability.taken) setTaken(availability.taken)
        }
      } else setError(result.error ?? 'Could not cancel the booking.')
    } catch { setError('Could not cancel the booking. Please try again.') }
    finally { setPending(false) }
  }
  const bus = coaches[operator]
  const layout = seatsFor(operator)
  const total = trip ? selected.reduce((sum, s) => sum + fareFor(trip, operator, s), 0) : 0
  const options = trip ? coaches.map((c, i) => ({ c, i, available: seatsFor(i).filter(s => !s.taken && !taken[i]?.includes(s.id)).length, fare: fareFor(trip, i) }))
    .filter(({ c, i }) => !hasDeparted(trip, i) && (filter === 'All buses' || (filter === 'AC only' ? c.model.startsWith('AC') : c.type === filter)))
    .sort((a, b) => sort === 'Lowest fare' ? a.fare - b.fare : sort === 'Earliest departure' ? a.c.time - b.c.time : sort === 'Top rated' ? Number(b.c.rating) - Number(a.c.rating) : a.i - b.i) : []

  return <div className="min-h-screen bg-paper font-sans text-ink">
    <header className="relative z-20 border-b border-[#18382d]/8 bg-[#fffefa]">
      <div className={`${shell} flex min-h-[72px] flex-wrap items-center justify-between gap-x-4 gap-y-1`}>
        <a href="/" className="flex min-h-11 shrink-0 items-center gap-2.5 font-display text-[23px] font-extrabold tracking-[-.055em]"><span className="grid size-9 place-items-center rounded-[11px] bg-forest text-[#f6ad91]"><Icon name="bus" size={22}/></span>coachway<span className="-ml-2 text-[#b64b2d]">.</span></a>
        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-5">
          <a href="/bus-tickets" className="hidden min-h-11 items-center gap-2 rounded-lg bg-[#e9f0e9] px-3.5 text-sm font-extrabold text-forest sm:inline-flex"><Icon name="bus" size={17}/> Bus tickets</a>
          <button className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-bold hover:text-[#a4442a]" onClick={() => openInfo('help')}><Icon name="help" size={17}/> Help</button>
          <button className={secondary} onClick={() => openInfo('trips')}><Icon name="ticket" size={17}/> My trips</button>
        </nav>
      </div>
    </header>
    <main>
      <section className="relative isolate min-h-[425px] overflow-hidden bg-forest text-white sm:min-h-[448px]">
        {hero && <Image src="/mountain-coach.webp" alt="Orange coach on a winding mountain road in the Western Ghats" fill sizes="100vw" preload onError={() => setHero(false)} className="object-cover object-[62%_58%] sm:object-[center_59%]"/>}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,36,28,.97)_0%,rgba(12,35,27,.84)_30%,rgba(12,33,26,.35)_63%,rgba(12,33,26,.06)_100%)] max-sm:bg-[linear-gradient(90deg,rgba(12,36,28,.95),rgba(12,36,28,.6))]" />
        <div className={`${shell} relative pt-14 sm:pt-[65px]`}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#214638] px-3 py-1.5 text-xs font-extrabold tracking-[.14em] text-[#ffdfd0] uppercase"><Icon name="sparkle" size={13}/> A better way to go</span>
          <h1 className="mt-5 max-w-[640px] font-display text-[clamp(2.65rem,5.5vw,5.2rem)] leading-[.99] font-extrabold tracking-[-.063em] [word-spacing:.035em]">The road looks<br/>{' '}better from <span className="text-[#ffab89]">here.</span></h1>
          <p className="mt-5 max-w-[435px] text-base leading-relaxed font-semibold text-[#f2f4ec] sm:text-lg">Find your bus, pick your perfect seat, and get going. Intercity travel, made refreshingly simple.</p>
        </div>
      </section>
      <div className={`${shell} relative z-10 -mt-[76px]`}>
        <form onSubmit={e => { e.preventDefault(); void search(form) }} className="rounded-[24px] border border-line bg-[#fffefa] p-4 shadow-[0_12px_36px_#29453412] sm:p-[18px]">
          <div className="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_1.15fr_auto]">
            {(['from', 'swap', 'to'] as const).map(key => key === 'swap' ?
              <button key={key} type="button" aria-label="Swap origin and destination" className="grid size-11 place-self-center place-items-center rounded-full border border-line bg-white text-forest hover:bg-[#e9f0e9]" onClick={() => setForm(f => ({ ...f, from: f.to, to: f.from }))}><Icon name="swap" size={19}/></button> :
              <label key={key} className="flex min-w-0 items-center gap-3 rounded-xl border border-line bg-paper px-3.5 py-2 text-forest">
                <Icon name={key === 'from' ? 'bus' : 'pin'} size={22}/>
                <span className="min-w-0 grow"><span className="block text-xs font-extrabold tracking-[.12em] text-muted uppercase">{key}</span><select value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} className="min-h-11 w-full bg-transparent pr-1 text-base font-extrabold text-ink">{cities.map(c => <option key={c}>{c}</option>)}</select></span>
              </label>)}
            <label className="flex min-w-0 items-center gap-3 rounded-xl border border-line bg-paper px-3.5 py-2 text-forest">
              <Icon name="calendar" size={22}/><span className="min-w-0 grow"><span className="block text-xs font-extrabold tracking-[.12em] text-muted uppercase">Travel date</span><input type="date" required min={today || undefined} max={latest || undefined} value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className="min-h-11 w-full min-w-0 bg-transparent text-base font-extrabold text-ink"/></span>
            </label>
            <button className={`${primary} lg:px-7`} disabled={searching}><Icon name="search"/> {searching ? 'Searching…' : 'Search buses'} <span className="hidden lg:inline"><Icon name="arrow" size={17}/></span></button>
          </div>
          {searchError && <p role="alert" className="mt-3 text-sm font-bold text-[#a13824]">{searchError}</p>}
        </form>
      </div>
      <div className={`${shell} pt-5`}>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-2 border-b border-line pb-5 text-sm font-bold text-muted sm:justify-start">
          {[['ticket', 'Instant confirmation'], ['seat', 'Pick your own seat'], ['shield', 'Clear fares, no surprises']].map(([icon, label]) => <span key={label} className="flex items-center gap-2"><span className="text-[#2b684f]"><Icon name={icon} size={18}/></span>{label}</span>)}
        </div>
      </div>

      {trip && <section ref={resultRef} className={`${shell} scroll-mt-4 pt-9`} aria-label="Search results">
        <p className={`${eyebrow} text-[#9d452e]`}>Find your ride</p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-.05em]">{trip.from} → {trip.to}</h2>
        <p className="mt-2 text-sm font-bold text-muted">{dateLabel(trip.date)} · Sample departures</p>
        <div className="my-5 flex flex-wrap justify-between gap-3">
          <div className="flex flex-wrap gap-2">{['All buses', 'Seater', 'Sleeper', 'AC only'].map(f => <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)} className={f === filter ? 'min-h-11 rounded-xl bg-forest px-4 text-sm font-bold text-white' : secondary}>{f}</button>)}</div>
          <label className="flex items-center gap-2 text-sm font-bold">Sort by <select value={sort} onChange={e => setSort(e.target.value)} className={`${field} mt-0 w-auto`}>{['Recommended', 'Lowest fare', 'Earliest departure', 'Top rated'].map(s => <option key={s}>{s}</option>)}</select></label>
        </div>
        {searching ? <p role="status" className="rounded-2xl border border-line bg-white p-5">Checking seat availability…</p> : taken.length === 0 ?
          <p className="rounded-2xl border border-line bg-white p-5">Availability is unavailable. Try searching again.</p> :
          <div className="space-y-3">
            <p className="text-sm font-bold text-muted">{options.length} {options.length === 1 ? 'bus' : 'buses'} found</p>
            {options.length === 0 && <p className="rounded-2xl border border-line bg-white p-5">No matching departures. Try another filter or date.</p>}
            {options.map(({ c, i, available, fare }) => {
              const route = routeFor(trip.from, trip.to)!
              const [h, m] = route.time.split(' ').map(str => parseInt(str))
              const end = c.time + h * 60 + m
              return <article key={c.name} className="grid gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm md:grid-cols-[1.2fr_1.2fr_auto] md:items-center">
                <div className="flex items-start gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#edf3ee] font-display text-xl font-extrabold text-forest">{c.mark}</span><div><h3 className="font-display text-lg font-extrabold">{c.name}</h3><p className="text-sm text-muted">{c.model}</p><p className="mt-2 flex items-center gap-1 text-sm font-bold text-forest"><Icon name="star" size={15}/>{c.rating} <span className="font-normal text-muted">· Sample rating</span></p></div></div>
                <div><div className="flex flex-wrap items-center gap-3 font-display font-extrabold"><b>{c.start}</b><span className="text-sm font-semibold text-muted">— {route.time} —</span><b>{clock(end)}</b>{end >= 1440 && <span className="text-xs text-muted">+1 day</span>}</div><p className="mt-2 text-sm text-muted">{c.features}</p></div>
                <div className="flex flex-wrap items-center justify-between gap-2 md:justify-end"><div className="md:text-right"><p className="text-sm text-muted">From <b className="text-lg text-ink">{money(fare)}</b></p><p className="text-sm text-muted">{available} available</p></div><button disabled={!available} className={primary} onClick={() => openBooking(i)}>{available ? 'View seats' : 'Sold out'} <Icon name="arrow" size={17}/></button></div>
              </article>
            })}
          </div>}
      </section>}

      <section className={`${shell} py-9 sm:py-[42px]`} id="popular-routes">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div><p className={`${eyebrow} text-[#9d452e]`}>The road edit</p><h2 className="mt-2 font-display text-[clamp(2rem,4vw,2.75rem)] leading-tight font-extrabold tracking-[-.06em]">Popular routes</h2><p className="mt-2 text-sm font-semibold text-muted sm:text-base">The journeys worth getting on board for.</p></div>
          <button aria-expanded={allRoutes} className={secondary} onClick={() => setAllRoutes(v => !v)}>{allRoutes ? 'Show fewer routes' : 'View all routes'} <Icon name="arrow" size={17}/></button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {routes.slice(0, allRoutes ? routes.length : 4).map(route => <button type="button" disabled={searching} key={route.from + route.to} onClick={() => void search({ from: route.from, to: route.to, date: form.date || dateAt(1) })} className="group overflow-hidden rounded-2xl border border-line bg-white text-left shadow-[0_3px_10px_#1b332708] hover:border-[#729883] focus-visible:outline-offset-2">
            <div className={`relative h-[108px] ${route.tone === 'peach' ? 'bg-[#f7e1d8] text-[#9b4d39]' : route.tone === 'mint' ? 'bg-[#e1ece0] text-[#3c7058]' : route.tone === 'sand' ? 'bg-[#f5ead3] text-[#8c5a29]' : 'bg-[#eae5f0] text-[#695483]'}`}><Landmark tone={route.tone}/><span className="absolute top-3 left-3 rounded-full bg-white/85 px-2.5 py-1 text-xs font-extrabold text-ink">{route.state}</span></div>
            <div className="p-4"><h3 className="font-display text-[16px] font-extrabold leading-snug">{route.from} <span className="text-[#9d452e]">→</span> {route.to}</h3><div className="mt-2 flex items-center justify-between gap-1 text-sm text-muted"><span className="flex items-center gap-1"><Icon name="clock" size={15}/>{route.time}</span><span>From <b className="text-forest">{money(route.fare)}</b></span></div></div>
          </button>)}
        </div>
      </section>
      <section className={`${shell} pb-12`}>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#e9f0e9] p-6 sm:p-8">
          <div><p className={`${eyebrow} text-forest`}>Good to know</p><h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight">A little help for the road.</h2><p className="mt-2 text-sm text-muted">Find answers about berths, boarding points, and your booking reference.</p></div>
          <button className={secondary} onClick={() => openInfo('help')}>Booking help <Icon name="arrow" size={17}/></button>
        </div>
      </section>
    </main>
    <footer className="border-t border-line bg-[#fffefa]"><div className={`${shell} flex flex-wrap items-center justify-between gap-2 py-6 text-sm text-muted`}><b className="font-display text-lg text-ink">coachway.</b><p>Demo schedules and fares. No live travel or payment processing.</p></div></footer>

    {modal === 'help' && <Modal title="Booking help" close={dismiss}>
      <div className="space-y-3">{[
        ['What is the difference between a seat and a berth?', 'A seater has upright or reclining seats. A sleeper coach has flat berths on a lower and upper deck. Switch decks on the seat map to see both.'],
        ['What does a women-only seat mean?', 'A pink seat is reserved for a passenger who selects Female in the passenger details. Unrestricted seats can be selected for any passenger.'],
        ['How do boarding and drop-off points work?', 'Choose a pickup point and a drop-off point during checkout. Both are shown on the confirmation.'],
        ['Where can I find my reservation?', 'Save the full reference from your confirmation and enter it under My trips. You can also download a text copy.'],
        ['Can I cancel my reservation?', 'Open My trips and enter your booking reference. You can cancel a demo reservation before departure, which releases its seats.'],
        ['Can I pay or travel with this ticket?', 'No. Coachway is using sample departures and demo fares. It saves reservations against demo inventory, but does not charge you or issue live travel tickets.'],
      ].map(([q, a]) => <details key={q} className="rounded-xl border border-line bg-white px-4"><summary className="min-h-11 py-3 text-sm font-extrabold">{q}</summary><p className="pb-4 text-sm leading-relaxed text-muted">{a}</p></details>)}</div>
    </Modal>}
    {modal === 'trips' && <Modal title="Find your trip" close={dismiss}>
      <form onSubmit={lookup} className="mb-5 flex flex-wrap items-end gap-3"><label className="min-w-[190px] flex-1 text-sm font-bold">Booking reference<input className={field} placeholder="CW-…" maxLength={45} value={reference} onChange={e => setReference(e.target.value)} required /></label><button className={primary} disabled={pending}>{pending ? 'Looking up…' : 'Find booking'}</button></form>
      {error && <p role="alert" className="mb-3 text-sm font-bold text-[#a13824]">{error}</p>}{ticket && <Ticket ticket={ticket}/>}
      {ticket?.canCancel && <div className="mt-4">
        {cancelReview ? <><p className="mb-3 text-sm text-muted">Cancel this reservation and release all of its seats? This cannot be undone.</p><div className="flex flex-wrap gap-2"><button className={secondary} disabled={pending} onClick={() => setCancelReview(false)}>Keep reservation</button><button className={primary} disabled={pending} onClick={() => void cancelTrip()}>{pending ? 'Cancelling…' : 'Yes, cancel reservation'}</button></div></> : <button className={secondary} onClick={() => setCancelReview(true)}>Cancel reservation</button>}
      </div>}
    </Modal>}
    {modal === 'booking' && trip && <Modal title={step === 3 ? 'Reservation saved' : 'Book your journey'} close={dismiss}>
      {step === 3 && ticket ? <Ticket ticket={ticket}/> : <>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#e9f0e9] px-4 py-3 text-sm"><b>{trip.from} → {trip.to}</b><span>{dateLabel(trip.date)} · {bus.start} · {bus.name}</span></div>
        <ol className="my-4 flex flex-wrap items-center gap-2 text-sm font-bold">{['Seats', 'Passengers', 'Review'].map((label, i) => <li aria-current={step === i ? 'step' : undefined} key={label} className={`rounded-full px-3 py-1.5 ${step === i ? 'bg-forest text-white' : 'bg-white text-muted'}`}>{i + 1}. {label}</li>)}</ol>
        {error && <p role="alert" className="mb-4 rounded-xl bg-[#f8e4df] px-3 py-2.5 text-sm font-bold text-[#922f20]">{error}</p>}
        {step === 0 && <>
          <h3 tabIndex={-1} ref={stepRef} className="font-display text-lg font-extrabold">Choose up to 6 {bus.type === 'Sleeper' ? 'berths' : 'seats'}</h3>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">{[['bg-white border-[#a5b9ab]', 'Available'], ['bg-[#f6dce7] border-[#cc879f]', 'Women only'], ['bg-[#e9e9e4] border-line', 'Taken'], ['bg-forest border-forest', 'Selected']].map(([color, label]) => <span key={label} className="flex items-center gap-1.5"><span className={`size-3 rounded border ${color}`}/>{label}</span>)}</div>
          {bus.type === 'Sleeper' && <div className="mt-4 flex flex-wrap gap-2">{[['L', 'Lower deck'], ['U', 'Upper deck']].map(([d, label]) => <button key={d} aria-pressed={deck === d} className={deck === d ? 'min-h-11 rounded-xl bg-forest px-4 text-sm font-bold text-white' : secondary} onClick={() => setDeck(d)}>{label}</button>)}</div>}
          <div className="mt-4 rounded-2xl border border-line bg-[#f4f5ef] p-3 sm:p-4">
            <p className="mb-3 flex items-center gap-2 border-b border-line pb-3 text-sm font-bold text-muted"><Icon name="bus" size={17}/> Front of bus · {bus.model}</p>
            <div className={bus.type === 'Sleeper' ? 'mx-auto grid max-w-[380px] grid-cols-3 gap-2' : 'mx-auto grid max-w-[400px] grid-cols-4 gap-2'}>
              {layout.filter(s => bus.type === 'Seater' || s.deck === deck).map((s, i) => {
                const disabled = s.taken || taken[operator]?.includes(s.id)
                const active = selected.includes(s.id)
                return <button key={s.id} type="button" disabled={disabled} aria-pressed={active} aria-label={`${s.id}, ${disabled ? 'taken' : `${s.women ? 'women only, ' : ''}${money(fareFor(trip, operator, s.id))}`}`} onClick={() => { setError(''); if (!active && selected.length >= 6) { setError('You can select up to 6 seats per booking.'); return } setSelected(old => active ? old.filter(x => x !== s.id) : [...old, s.id]) }} className={`min-h-11 rounded-lg border px-1 text-sm font-extrabold ${bus.type === 'Seater' && i % 4 === 1 ? 'mr-2 sm:mr-5' : ''} ${bus.type === 'Sleeper' && i % 3 === 0 ? 'mr-2 sm:mr-6' : ''} ${active ? 'border-forest bg-forest text-white' : disabled ? 'border-line bg-[#e9e9e4] text-muted line-through' : s.women ? 'border-[#cc879f] bg-[#f6dce7] text-[#751f45]' : 'border-[#a5b9ab] bg-white text-forest hover:bg-[#e2eee4]'}`}>{s.id}</button>
              })}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-muted">{selected.length ? selected.join(', ') : 'No seats selected'} · <b className="text-ink">{money(total)}</b></p><button className={primary} disabled={!selected.length} onClick={() => { setError(''); setStep(1) }}>Continue <Icon name="arrow" size={17}/></button></div>
        </>}
        {step === 1 && <form onSubmit={e => { e.preventDefault(); setError(''); setStep(2) }} className="space-y-4">
          <h3 tabIndex={-1} ref={stepRef} className="font-display text-lg font-extrabold">Boarding and passenger details</h3>
          <p className="text-sm text-muted">This is a demo. Use sample names and contact details.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-bold">Boarding point<select required value={boarding} onChange={e => setBoarding(e.target.value)} className={field}><option value="">Select pickup</option>{stopNames[trip.from].map(s => <option key={s}>{s}</option>)}</select></label>
            <label className="text-sm font-bold">Drop-off point<select required value={dropping} onChange={e => setDropping(e.target.value)} className={field}><option value="">Select drop-off</option>{stopNames[trip.to].map(s => <option key={s}>{s}</option>)}</select></label>
          </div>
          {selected.map(seat => {
            const only = layout.find(s => s.id === seat)?.women
            const p = details[seat] ?? { name: '', age: '', gender: '' }
            const set = (key: 'name' | 'age' | 'gender', value: string) => setDetails(old => ({ ...old, [seat]: { ...p, [key]: value } }))
            return <fieldset key={seat} className="grid gap-3 rounded-xl border border-line bg-white p-3 sm:grid-cols-[1.45fr_.65fr_1fr]">
              <legend className="px-1 text-sm font-extrabold">Seat {seat}{only ? ' · Women only' : ''}</legend>
              <label className="text-sm font-bold">Full name<input required className={field} value={p.name} minLength={2} maxLength={80} onChange={e => set('name', e.target.value)}/></label>
              <label className="text-sm font-bold">Age<input required type="number" min={1} max={120} className={field} value={p.age} onChange={e => set('age', e.target.value)}/></label>
              <label className="text-sm font-bold">Gender<select required className={field} value={p.gender} onChange={e => set('gender', e.target.value)}><option value="">Select gender</option>{(only ? ['Female'] : genders).map(g => <option key={g}>{g}</option>)}</select></label>
            </fieldset>
          })}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-bold">Contact email<input required type="email" placeholder="traveler@example.com" maxLength={160} className={field} value={contact.email} onChange={e => setContact(c => ({ ...c, email: e.target.value }))}/></label>
            <label className="text-sm font-bold">Mobile number<input required type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} placeholder="10 digits" className={field} value={contact.phone} onChange={e => setContact(c => ({ ...c, phone: e.target.value }))}/></label>
          </div>
          <div className="flex flex-wrap justify-between gap-3"><button type="button" className={secondary} onClick={() => setStep(0)}>Back to seats</button><button className={primary}>Review booking <Icon name="arrow" size={17}/></button></div>
        </form>}
        {step === 2 && <div>
          <h3 tabIndex={-1} ref={stepRef} className="font-display text-lg font-extrabold">Review and confirm</h3>
          <div className="my-4 space-y-3 rounded-xl border border-line bg-white p-4 text-sm">
            <p><b>Boarding:</b> {boarding} · <b>Drop-off:</b> {dropping}</p>
            {selected.map(s => <p className="flex flex-wrap justify-between gap-2" key={s}><span>{s} · {details[s]?.name} · {details[s]?.gender}</span><b>{money(fareFor(trip, operator, s))}</b></p>)}
            <p className="flex justify-between border-t border-line pt-3 text-base font-extrabold"><span>Demo total</span>{money(total)}</p>
          </div>
          <p className="mb-4 text-sm text-muted">No payment will be collected. This confirmation is not a travel ticket.</p>
          <div className="flex flex-wrap justify-between gap-3"><button className={secondary} disabled={pending} onClick={() => setStep(1)}>Edit details</button><button className={primary} disabled={pending} onClick={() => void confirm()}>{pending ? 'Saving reservation…' : 'Confirm demo reservation'}</button></div>
        </div>}
      </>}
    </Modal>}
  </div>
}

