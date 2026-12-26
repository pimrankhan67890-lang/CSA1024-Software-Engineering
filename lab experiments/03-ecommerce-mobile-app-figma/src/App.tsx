import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import marketplace from './marketplace-catalog.json'

const paths: Record<string, ReactNode> = {
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  down: <path d="m6 9 6 6 6-6"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
  heart: <path d="M20.8 8.7c0 4.1-8.8 9.3-8.8 9.3S3.2 12.8 3.2 8.7a4.5 4.5 0 0 1 8.8-1 4.5 4.5 0 0 1 8.8 1Z"/>,
  user: <><circle cx="12" cy="7.5" r="3.2"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/></>,
  bag: <><path d="M5 7h14l1.5 14h-17L5 7Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></>,
  home: <><path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-7h6v7"/></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
  fashion: <path d="m8 4-5 3-2 5 4 2 2-3v10h10V11l2 3 4-2-2-5-5-3c0 4-8 4-8 0Z"/>,
  headphones: <><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/></>,
  shoe: <path d="M3 15c3 0 5-2 6-6l5 2 2 3 5 1c1 0 2 2 1 4H2v-3l1-1Zm-1 3h20m-11-7-1 2m4-1-1 2"/>,
  sparkle: <><path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/><path d="M19 2v5m-2.5-2.5h5"/></>,
  watch: <><rect x="6" y="6" width="12" height="12" rx="3"/><path d="m8 6 1-5h6l1 5m-8 12 1 5h6l1-5m-4-9v3l2 1"/></>,
  star: <path d="m12 2 3 6.4 7 .9-5 5 1.1 7-6.1-3.3-6.1 3.3 1.1-7-5-5 7-.9L12 2Z"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  minus: <path d="M5 12h14"/>,
  check: <path d="m4 12 5 5L20 6"/>,
  truck: <><path d="M2 5h13v12H2Zm13 5h4l3 4v3h-7"/><circle cx="6" cy="18" r="2" fill="white"/><circle cx="18" cy="18" r="2" fill="white"/></>,
  shield: <><path d="m12 2 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5l8-3Z"/><path d="m8 12 3 3 5-6"/></>,
  phone: <><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/></>,
  fitness: <><path d="M7 12h10M4 7H2v10h2m3-13H4v16h3Zm10 0h3v16h-3Zm3 3h2v10h-2"/></>,
  toy: <><path d="M4 5h16v14H4Z"/><circle cx="8" cy="9" r=".6"/><circle cx="16" cy="15" r=".6"/><circle cx="12" cy="12" r=".6"/></>,
  luggage: <><rect x="5" y="6" width="14" height="14" rx="2"/><path d="M9 6V3h6v3m-6 4v6m6-6v6M8 20v2m8-2v2"/></>,
  help: <><circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.8c-1 .5-1 1-1 2.2m0 3h.01"/></>,
}

function Icon({ name, size = 22, className = '' }: { name: string; size?: number; className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>{paths[name]}</svg>
}

const categories = [
  { name: 'All deals', icon: 'bolt', tone: 'bg-[#ffeadf] text-[#b93412]' },
  { name: 'Fashion', icon: 'fashion', tone: 'bg-[#f0e8ff] text-[#693ba2]' },
  { name: 'Electronics', icon: 'headphones', tone: 'bg-[#e2efff] text-[#265795]' },
  { name: 'Footwear', icon: 'shoe', tone: 'bg-[#fff0d6] text-[#875007]' },
  { name: 'Accessories', icon: 'bag', tone: 'bg-[#ffe8ef] text-[#a43f65]' },
  { name: 'Wearables', icon: 'watch', tone: 'bg-[#e2f2e5] text-[#34683f]' },
  { name: 'Beauty', icon: 'sparkle', tone: 'bg-[#fbe5ef] text-[#94375b]' },
  { name: 'Home', icon: 'home', tone: 'bg-[#f5e9dc] text-[#785037]' },
  { name: 'Fitness', icon: 'fitness', tone: 'bg-[#e7efdf] text-[#3c622d]' },
  { name: 'Toys', icon: 'toy', tone: 'bg-[#fff1d2] text-[#7d500b]' },
  { name: 'Mobile accessories', icon: 'phone', tone: 'bg-[#e8e9ff] text-[#464384]' },
  { name: 'Travel', icon: 'luggage', tone: 'bg-[#e1eff0] text-[#275b66]' },
]

const featured = [
  { id: 'audio', name: 'Studio Wireless Headphones', category: 'Electronics', price: 2499, old: 4999, rating: '4.8', reviews: '1.2k', color: '#e1d9f7', description: 'Lose yourself in rich, balanced sound. A cushioned headband, soft ear cups, and wireless design make these an everyday favorite.' },
  { id: 'sneaker', name: 'Court Classic Sneakers', category: 'Footwear', price: 1799, old: 2999, rating: '4.7', reviews: '846', color: '#fce2cc', description: 'A vintage court silhouette with a cushioned footbed and grippy gum sole. An easy pair for day-to-day wear.' },
  { id: 'bag', name: 'The Everyday Mini Bag', category: 'Accessories', price: 1299, old: 2199, rating: '4.9', reviews: '532', color: '#f4d9dc', description: 'A structured mini bag in a warm cocoa finish. The compact interior fits your phone, keys, and daily essentials.' },
  { id: 'watch', name: 'Pulse Active Smartwatch', category: 'Wearables', price: 2999, old: 5999, rating: '4.6', reviews: '978', color: '#dbe6d0', description: 'Keep your daily movement and notifications within reach. A bright display pairs with a comfortable woven strap.' },
]
type Product = typeof featured[number] & { brand?: string; source?: string; sourcePrice?: string; images?: string[] }
const products: Product[] = [...featured, ...marketplace]
type Page = 'home' | 'browse' | 'saved' | 'bag' | 'account' | 'checkout' | 'product' | 'order' | 'help'
type Order = { id: string; count: number; total: number; date: string; items: { id: string; quantity: number }[] }
const departments = [
  { name: 'Electronics', title: 'The tech edit', copy: 'Audio, keyboards & more', background: 'bg-[#e7e9ff]', brand: 'JLab' },
  { name: 'Beauty', title: 'Beauty cabinet', copy: 'Get ready with Glossier', background: 'bg-[#ffe8ef]', brand: 'Glossier' },
  { name: 'Home', title: 'Make it yours', copy: 'Small upgrades for your space', background: 'bg-[#efe9df]', brand: 'Umbra' },
  { name: 'Travel', title: 'Going places', copy: 'Pack up with Herschel', background: 'bg-[#e3eeec]', brand: 'Herschel' },
]
const questions = [
  ['Are these real products?', 'Listings with a brand name link to the original product page and use the brand’s catalog photos. Shoppop flash deals are sample listings.'],
  ['How are prices shown?', 'Brand catalog prices are snapshots converted from US dollars at a fixed rate of ₹85 per US dollar. They are estimates, not live offers. Check the original product page for current prices and availability.'],
  ['Will my order ship?', 'No. Checkout, order confirmation, and delivery information are part of this preview. No money is collected and nothing ships.'],
  ['Where are my saved items and orders?', 'Your bag, recently viewed products, saved items, and demo orders are held in this page until you refresh it.'],
]
const money = (n: number) => `₹${n.toLocaleString('en-IN')}`
const iconButton = 'relative grid size-11 shrink-0 place-items-center rounded-full transition hover:bg-[#f4eee8]'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#ae2d10] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#8f240c]'
const inputStyle = 'min-h-12 w-full rounded-xl border border-[#d8cfc7] bg-white px-4 text-sm'
const slides = [
  { tag: 'THE BIG DROP', lines: ['Big finds.', 'Bigger deals.'], copy: 'The styles you want, at prices you’ll love.', action: 'Shop the drop', category: 'All deals', image: 'hero', shade: '#a52b0e' },
  { tag: 'THE SOUND EDIT', lines: ['Tune in.', 'Zone out.'], copy: 'Upgrade your everyday listening.', action: 'Shop electronics', category: 'Electronics', image: 'tech-banner', shade: '#171f88' },
  { tag: 'THE STYLE EDIT', lines: ['Small bag.', 'Big energy.'], copy: 'The finishing touch for every day.', action: 'Shop accessories', category: 'Accessories', image: 'bag', shade: '#83324f' },
]

function Brand({ light = false }: { light?: boolean }) {
  return <span className="inline-flex items-center gap-2 text-[26px] leading-none font-black tracking-[-0.085em]"><span className={`grid size-9 place-items-center rounded-[11px] ${light ? 'bg-white text-[#b93412]' : 'bg-[#ff5a25] text-[#21130e]'}`}><Icon name="bag" size={21}/></span><span>shop<span className={light ? 'text-white' : 'text-[#b93412]'}>pop</span><span className={light ? 'text-white' : 'text-[#b93412]'}>.</span></span></span>
}

function ProductImage({ product, className = '', index = 0, eager = false }: { product: Product; className?: string; index?: number; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <div style={{ backgroundColor: product.color }} className={`relative grid place-items-center overflow-hidden ${className}`}>
    {failed ? <Icon name={categories.find(c => c.name === product.category)?.icon ?? 'bag'} size={42}/> : <img src={product.images?.[index] ?? `/shop/${product.id}.webp`} loading={eager ? 'eager' : 'lazy'} alt={product.name} onError={() => setFailed(true)} className={`h-full w-full transition duration-300 group-hover:scale-[1.04] ${product.images ? 'object-contain mix-blend-multiply p-2' : 'object-cover'}`}/>}
  </div>
}

function Card({ product, saved, onSave, onOpen, onAdd }: { product: Product; saved: boolean; onSave: () => void; onOpen: () => void; onAdd: () => void }) {
  return <article className="relative min-w-0 overflow-hidden rounded-[20px] border border-[#eee5dd] bg-white">
    <button onClick={onOpen} aria-label={`View ${product.name}`} className="group block w-full text-left">
      <ProductImage product={product} className="aspect-[1.22] w-full"/>
      <div className="p-3 sm:p-4">
        <p className="text-sm text-[#665a53]">{product.brand ?? product.category}</p>
        <h3 className="mt-1 line-clamp-2 min-h-[2.5em] text-sm leading-snug font-extrabold sm:text-base">{product.name}</h3>
        {product.rating ? <p className="mt-2 flex items-center gap-1.5 text-sm"><Icon name="star" size={14} className="fill-[#a65608] text-[#a65608]"/><b>{product.rating}</b><span className="text-[#665a53]">({product.reviews})</span></p> : <p className="mt-2 text-sm text-[#665a53]">Est. price</p>}
      </div>
    </button>
    {product.price < product.old && <span className="pointer-events-none absolute top-3 left-2 rounded-md bg-[#211a17] px-2 py-1 text-xs font-extrabold text-white sm:left-3">{Math.round(100 * (1 - product.price / product.old))}% OFF</span>}
    <button onClick={onSave} aria-label={`${saved ? 'Unsave' : 'Save'} ${product.name}`} aria-pressed={saved} className={`${iconButton} absolute top-2 right-2 bg-white ${saved ? 'text-[#ae2d10]' : ''}`}><Icon name="heart" size={20} className={saved ? 'fill-current' : ''}/></button>
    <div className="flex flex-wrap items-center justify-between gap-x-1 px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="flex flex-wrap items-baseline gap-x-2"><strong className="text-base tracking-tight sm:text-lg">{money(product.price)}</strong>{product.price < product.old && <del className="text-sm text-[#665a53]">{money(product.old)}</del>}</div>
      <button onClick={onAdd} aria-label={`Add ${product.name} to bag`} className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#ffebe0] text-[#9e2b0f] transition hover:bg-[#ffd6bf]"><Icon name="plus" size={20}/></button>
    </div>
  </article>
}

function Modal({ label, children, onClose }: { label: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return <dialog ref={ref} aria-label={label} onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose() }} className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-[24px] bg-white p-0 text-[#211a17] shadow-xl backdrop:bg-[#24160e]/55">
    <div className="relative p-5 sm:p-7">
      <button onClick={onClose} aria-label="Close dialog" className={`${iconButton} absolute top-3 right-3 z-10 bg-white`} autoFocus><Icon name="close"/></button>
      {children}
    </div>
  </dialog>
}

function Empty({ icon, title, text, action }: { icon: string; title: string; text: string; action: () => void }) {
  return <div className="grid justify-items-center rounded-3xl border border-[#eee5dd] bg-white px-5 py-16 text-center"><span className="mb-5 grid size-16 place-items-center rounded-2xl bg-[#ffe9dd] text-[#ae2d10]"><Icon name={icon} size={28}/></span><h2 className="text-2xl font-black">{title}</h2><p className="mt-2 mb-5 text-sm text-[#665a53]">{text}</p><button className={primary} onClick={action}>Explore the shop <Icon name="arrow" size={17}/></button></div>
}

function Countdown() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer) }, [])
  const end = new Date(now)
  end.setHours(24, 0, 0, 0)
  const remaining = Math.max(0, Math.floor((+end - now) / 1000))
  return <div aria-label="Offer ends at midnight" className="flex items-center gap-1.5"><Icon name="clock" size={16} className="text-[#a82e10]"/><span className="mr-1 hidden text-sm font-bold text-[#665a53] sm:inline">Ends in</span>{[Math.floor(remaining / 3600), Math.floor(remaining / 60) % 60, remaining % 60].map((n, i) => <span key={i} className="grid min-w-8 place-items-center rounded-md bg-[#ffe8de] px-1.5 py-1.5 text-sm font-extrabold tabular-nums text-[#953012]">{String(n).padStart(2, '0')}</span>)}</div>
}

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [category, setCategory] = useState('All deals')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [brandFilter, setBrandFilter] = useState('')
  const [budget, setBudget] = useState('')
  const [limit, setLimit] = useState(16)
  const [slide, setSlide] = useState(0)
  const [saved, setSaved] = useState<string[]>([])
  const [bag, setBag] = useState<Record<string, number>>({})
  const [orders, setOrders] = useState<Order[]>([])
  const [selected, setSelected] = useState<Product | null>(null)
  const [productBack, setProductBack] = useState<Page>('browse')
  const [imageIndex, setImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [recent, setRecent] = useState<string[]>([])
  const [activeOrder, setActiveOrder] = useState<Order | null>(null)
  const [deliveryOpen, setDeliveryOpen] = useState(false)
  const [pin, setPin] = useState('')
  const [toast, setToast] = useState('')
  const [splash, setSplash] = useState(true)
  const [heroFailed, setHeroFailed] = useState(false)
  const bagCount = Object.values(bag).reduce((a, b) => a + b, 0)
  const subtotal = products.reduce((sum, p) => sum + p.price * (bag[p.id] ?? 0), 0)
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 49
  const search = query.trim().toLowerCase()
  const activeSlide = slides[slide]
  const matching = products.filter(p => (search || category === 'All deals' || p.category === category) && search.split(/\s+/).every(term => `${p.name} ${p.brand ?? 'Shoppop'} ${p.category} ${p.description}`.toLowerCase().includes(term)))
  const brands = Array.from(new Set(matching.map(p => p.brand ?? 'Shoppop'))).sort()
  const visibleProducts = matching.filter(p => (!brandFilter || brandFilter === (p.brand ?? 'Shoppop')) && (!budget || p.price <= Number(budget))).sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : sort === 'rated' ? Number(b.rating) - Number(a.rating) : 0)

  useEffect(() => {
    const timer = window.setTimeout(() => setSplash(false), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 800)
    return () => clearTimeout(timer)
  }, [])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(timer)
  }, [toast])

  function navigate(next: Page) {
    setPage(next)
    setQuery('')
    if (next === 'home' || next === 'browse') { setCategory('All deals'); setSort('featured'); resetFilters() }
    window.scrollTo(0, 0)
  }
  function browse(name: string) { navigate('browse'); setCategory(name) }
  function resetFilters() { setBudget(''); setBrandFilter(''); setLimit(16) }
  function openProduct(product: Product) {
    if (page !== 'product') setProductBack(page)
    setSelected(product)
    setImageIndex(0)
    setQuantity(1)
    setRecent(prev => [product.id, ...prev.filter(id => id !== product.id)].slice(0, 8))
    setPage('product')
    window.scrollTo(0, 0)
  }
  function backFromProduct() { setPage(productBack); window.scrollTo(0, 0) }
  function showOrder(order: Order) { setActiveOrder(order); navigate('order') }
  function changeQuantity(id: string, delta: number) {
    setBag(prev => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) }))
  }
  function add(p: Product, amount = 1) { changeQuantity(p.id, amount); setToast(`${p.name} added to your bag`) }
  function toggle(id: string) { setSaved(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]) }
  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!bagCount) return
    const date = new Date()
    const order = { id: `POP-${date.getTime().toString().slice(-7)}`, date: date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }), total: subtotal + shipping, count: bagCount, items: products.filter(p => bag[p.id]).map(p => ({ id: p.id, quantity: bag[p.id] })) }
    setOrders(prev => [order, ...prev])
    setBag({})
    showOrder(order)
    setToast('Demo order placed. No payment was taken.')
  }

  const nav = [{ label: 'Home', icon: 'home', page: 'home' }, { label: 'Browse', icon: 'grid', page: 'browse' }, { label: 'Saved', icon: 'heart', page: 'saved' }, { label: 'Bag', icon: 'bag', page: 'bag' }, { label: 'You', icon: 'user', page: 'account' }] as const
  const tiles = <div className="flex snap-x gap-2 overflow-x-auto px-0.5 pb-2 sm:grid sm:grid-cols-6 xl:grid-cols-12">{categories.map(c => <button key={c.name} onClick={() => browse(c.name)} aria-pressed={page === 'browse' && !search && category === c.name} className={`group flex min-h-11 min-w-[78px] shrink-0 snap-start flex-col items-center gap-2 rounded-2xl px-1 py-2 text-center text-sm font-bold leading-tight transition hover:bg-white ${page === 'browse' && !search && category === c.name ? 'bg-white text-[#a32d10] ring-1 ring-inset ring-[#ecbdab]' : ''}`}><span className={`${c.tone} grid size-[55px] place-items-center rounded-[18px] transition group-hover:-translate-y-0.5 sm:size-[64px]`}><Icon name={c.icon} size={27}/></span>{c.name === 'Mobile accessories' ? 'Mobile gear' : c.name}</button>)}</div>
  const productGrid = (items: Product[]) => <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">{items.map(p => <Card key={p.id} product={p} saved={saved.includes(p.id)} onSave={() => toggle(p.id)} onOpen={() => openProduct(p)} onAdd={() => add(p)}/>)}</div>
  const related = selected ? products.filter(p => p.category === selected.category && p.id !== selected.id).slice(0, 4) : []
  const summary = <><h2 className="text-xl font-black">Order summary</h2><dl className="mt-4 space-y-3 text-sm"><div className="flex justify-between"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div><div className="flex justify-between"><dt>Delivery</dt><dd>{shipping ? money(shipping) : 'Free'}</dd></div><div className="flex justify-between border-t border-[#eee5dd] pt-4 text-lg font-black"><dt>Total</dt><dd>{money(subtotal + shipping)}</dd></div></dl></>

  return <div className="min-h-screen bg-[#fcf9f5] text-[#211a17]">
    {splash && <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 hidden place-items-center bg-[#ae2d10] text-white motion-safe:grid motion-safe:animate-[splash_800ms_ease_both]"><div className="grid animate-[pop-in_450ms_ease_both] justify-items-center gap-4"><Brand light/><span className="text-sm font-bold tracking-wide">Good finds. Great prices.</span></div></div>}
    <div className="flex min-h-9 items-center justify-center gap-2 bg-[#241b18] px-4 text-center text-sm font-semibold text-[#fff7ef]"><Icon name="bolt" size={15} className="fill-[#ff9a63] text-[#ff9a63]"/><span>Free demo delivery on orders of ₹999+</span><button onClick={() => browse('All deals')} className="hidden min-h-11 items-center gap-1 text-[#ffc29f] underline underline-offset-4 sm:inline-flex">Shop now <Icon name="arrow" size={13}/></button></div>
    <header className="border-b border-[#eee5dd] bg-white">
      <div className="mx-auto flex max-w-[1256px] flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3.5 sm:px-7 lg:flex-nowrap lg:gap-5 lg:py-4">
        <button onClick={() => navigate('home')} aria-label="Shoppop home" className="inline-flex min-h-11 items-center pr-1"><Brand/></button>
        <button onClick={() => setDeliveryOpen(true)} className="flex min-h-11 items-center gap-1.5 rounded-lg text-left lg:ml-2"><Icon name="pin" size={19} className="text-[#ae2d10]"/><span className="hidden text-sm leading-tight sm:block"><span className="block text-[#665a53]">Delivering to</span><strong>{pin || 'Set location'}</strong></span><strong className="text-sm sm:hidden">{pin || 'Location'}</strong><Icon name="down" size={13}/></button>
        <form role="search" onSubmit={event => { event.preventDefault(); setPage('browse'); window.scrollTo(0, 0) }} className="order-3 flex h-12 w-full min-w-0 flex-1 basis-full items-center gap-2.5 rounded-xl border border-[#eae1d9] bg-[#f9f5f0] px-3.5 lg:order-none lg:ml-2 lg:basis-auto">
          <Icon name="search" size={20} className="shrink-0 text-[#6a5850]"/><input type="search" aria-label="Search products" placeholder="Search brands, products and more" value={query} onChange={event => { setQuery(event.target.value); setPage('browse'); setCategory('All deals'); resetFilters(); window.scrollTo(0, 0) }} className="min-w-0 flex-1 bg-transparent text-sm placeholder:text-[#6a5850]"/><button aria-label="Submit search" className="grid size-11 shrink-0 place-items-center rounded-lg text-[#ae2d10] hover:bg-[#ffebe0]"><Icon name="arrow" size={17}/></button>
        </form>
        <div className="ml-auto flex shrink-0 gap-1 lg:ml-0"><button onClick={() => navigate('saved')} aria-label="Saved items" className={`${iconButton} hidden sm:grid`}><Icon name="heart"/></button><button onClick={() => navigate('account')} aria-label="Your orders" className={`${iconButton} hidden sm:grid`}><Icon name="user"/></button><button onClick={() => navigate('bag')} aria-label={`Bag, ${bagCount} items`} className="relative flex min-h-11 items-center gap-2 rounded-xl bg-[#ffebe0] px-3 text-sm font-extrabold text-[#953012]"><Icon name="bag" size={19}/><span className="hidden sm:inline">Bag</span><span className="min-w-5 rounded-full bg-[#ae2d10] px-1 text-center text-xs leading-5 text-white">{bagCount}</span></button></div>
      </div>
      <nav aria-label="Shop departments" className="mx-auto hidden max-w-[1256px] items-center gap-4 border-t border-[#f5eee8] px-7 lg:flex">{['All deals', 'Electronics', 'Fashion', 'Home', 'Beauty', 'Fitness', 'Toys', 'Travel'].map((name, i) => <button key={name} onClick={() => browse(name)} aria-current={page === 'browse' && !search && category === name ? 'page' : undefined} className={`flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-extrabold hover:bg-[#ffebe0] ${i === 0 || (page === 'browse' && category === name) ? 'text-[#a22e10]' : ''}`}>{i === 0 && <Icon name="grid" size={15}/>} {name}</button>)}<button onClick={() => navigate('help')} className="ml-auto min-h-11 rounded-lg px-2 text-sm font-bold text-[#665a53] hover:bg-[#ffebe0]">Help center</button></nav>
    </header>

    <main className="mx-auto max-w-[1256px] px-4 pt-5 pb-28 sm:px-7 sm:pt-6 lg:pb-14">
      {page === 'home' && <>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,2.55fr)_minmax(0,1fr)]">
        <section aria-label="Featured offers" className="relative isolate min-h-[370px] overflow-hidden rounded-[24px] bg-[#a52b0e] text-white sm:min-h-[326px]" style={{ backgroundColor: activeSlide.shade }}>
          {!heroFailed && <img key={activeSlide.image} src={`/shop/${activeSlide.image}.webp`} onError={() => setHeroFailed(true)} alt="" className={`absolute inset-0 -z-20 h-full w-full object-cover motion-safe:animate-[appear_450ms_ease_both] ${slide < 2 ? 'object-[66%_center] sm:object-[center_46%]' : 'object-[center_53%] sm:left-auto sm:w-[63%]'}`}/>}
          {heroFailed && <Icon name={slide === 1 ? 'headphones' : slide === 2 ? 'bag' : 'shoe'} size={190} className="absolute right-[5%] bottom-4 -z-10 text-white/70"/>}
          <div className={`absolute inset-0 -z-10 ${slide === 0 ? 'bg-[linear-gradient(90deg,#a0260bea_0%,#b82b0abe_26%,#c32f0b35_58%,transparent_78%)]' : 'bg-[linear-gradient(90deg,#21132bf5_0%,#31182ee0_34%,#321a3440_78%)]'}`}/>
          <div key={slide} className="flex min-h-[inherit] flex-col items-start justify-center px-5 pt-7 pb-12 motion-safe:animate-[rise_400ms_ease_both] sm:px-11 lg:px-14">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffeedf] px-3 py-1.5 text-xs font-black tracking-[0.14em] text-[#862306]"><Icon name="bolt" size={14} className="fill-current"/>{activeSlide.tag}</span>
            <h1 className="mt-4 text-[clamp(2.65rem,5.8vw,4.65rem)] leading-[0.94] font-black tracking-[-0.075em]">{activeSlide.lines[0]}<br/>{activeSlide.lines[1]}</h1>
            <p className="mt-4 max-w-[15rem] text-sm font-semibold sm:max-w-none sm:text-base">{activeSlide.copy}</p>
            <button onClick={() => browse(activeSlide.category)} className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-xl bg-white px-4 text-sm font-extrabold text-[#241b18] transition hover:bg-[#ffeadf]">{activeSlide.action}<Icon name="arrow" size={17}/></button>
          </div>
          <div className="absolute right-2 bottom-1 flex rounded-full bg-[#431b13]/80 px-1 sm:right-5 sm:bottom-3">{slides.map((s, i) => <button key={s.tag} onClick={() => { setSlide(i); setHeroFailed(false) }} aria-label={`Show ${s.tag.toLowerCase()}`} aria-pressed={slide === i} className="grid min-h-11 min-w-11 place-items-center rounded-full"><span className={`h-2 rounded-full bg-white transition-all ${slide === i ? 'w-5' : 'w-2 opacity-65'}`}/></button>)}</div>
        </section>
        <div className="hidden gap-4 lg:grid">
          <button onClick={() => browse('Electronics')} className="relative isolate flex min-h-[146px] flex-col justify-center overflow-hidden rounded-3xl bg-[#14228a] p-5 text-left text-white">
            <img src="/shop/tech-banner.webp" alt="" className="absolute inset-0 -z-20 size-full object-cover object-right"/>
            <span className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0c176e] via-[#0c176e]/60 to-transparent"/>
            <span className="text-sm font-bold text-[#d8e4ff]">THE TECH EDIT</span><strong className="mt-1 text-2xl leading-tight tracking-tight">Plug into<br/>better tech</strong><Icon name="arrow" size={18} className="mt-2"/>
          </button>
          <button onClick={() => browse('Accessories')} className="relative isolate flex min-h-[146px] flex-col justify-center overflow-hidden rounded-3xl bg-[#f6ddde] p-5 text-left text-[#472820]">
            <img src="/shop/bag.webp" alt="" className="absolute inset-y-0 right-0 -z-20 h-full w-[62%] object-cover"/>
            <span className="absolute inset-0 -z-10 bg-gradient-to-r from-[#f6ddde] from-35% to-transparent to-75%"/>
            <span className="text-sm font-bold text-[#793c51]">STYLE FINDS</span><strong className="mt-1 text-2xl leading-tight tracking-tight">The finishing<br/>touch</strong><Icon name="arrow" size={18} className="mt-2"/>
          </button>
        </div>
        </div>
        <section className="mt-6 sm:mt-7" aria-labelledby="categories"><div className="mb-2 flex flex-wrap items-center justify-between gap-x-4"><h2 id="categories" className="text-xl font-black tracking-tight sm:text-2xl">Shop by department</h2><button onClick={() => browse('All deals')} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-extrabold text-[#a22e10]">Browse all <Icon name="arrow" size={16}/></button></div>{tiles}</section>
        <section className="mt-5 sm:mt-6" aria-labelledby="flash"><div className="mb-4 flex flex-wrap items-center justify-between gap-2"><div><div className="flex items-center gap-2"><Icon name="bolt" size={25} className="fill-[#ae2d10] text-[#ae2d10]"/><h2 id="flash" className="text-2xl font-black tracking-[-0.045em] sm:text-[32px]">Flash deals</h2></div><p className="mt-0.5 text-sm text-[#665a53]">Today’s picks from the Shoppop demo collection.</p></div><div className="flex flex-wrap items-center gap-x-4"><Countdown/><button onClick={() => { browse('All deals'); setBrandFilter('Shoppop') }} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-extrabold text-[#a22e10]">View all <Icon name="arrow" size={17}/></button></div></div>{productGrid(featured)}</section>
        <section className="mt-9" aria-labelledby="collections"><h2 id="collections" className="mb-3 text-2xl font-black tracking-tight sm:text-[32px]">Explore the collections</h2><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{departments.map(d => { const p = products.find(item => item.brand === d.brand && item.category === d.name); return <button key={d.name} onClick={() => browse(d.name)} className={`group flex flex-col rounded-2xl p-3 text-left transition hover:-translate-y-0.5 sm:p-4 ${d.background}`}>{p && <ProductImage product={{ ...p, color: 'transparent' }} className="mb-3 aspect-[1.45] w-full"/>}<strong className="leading-tight sm:text-xl">{d.title}</strong><span className="mt-1 text-sm text-[#54463f]">{d.copy}</span><Icon name="arrow" size={17} className="mt-3"/></button> })}</div></section>
        <section className="mt-9" aria-labelledby="brands"><div className="mb-4 flex flex-wrap items-center justify-between gap-2"><div><h2 id="brands" className="text-2xl font-black tracking-tight sm:text-[32px]">From the brands</h2><p className="mt-1 text-sm text-[#665a53]">Real product listings and photos from brand catalogs.</p></div><button onClick={() => browse('All deals')} className="inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-[#a22e10]">Explore the catalog <Icon name="arrow" size={17}/></button></div>{productGrid(['JLab', 'Allbirds', 'Glossier', 'Timex', 'Herschel', 'Umbra', 'Gaiam', 'Melissa & Doug'].flatMap(brand => products.find(p => p.brand === brand) ?? []))}</section>
        {recent.length > 0 && <section className="mt-9" aria-labelledby="recent"><h2 id="recent" className="mb-3 text-2xl font-black tracking-tight">Recently viewed</h2>{productGrid(recent.slice(0, 4).flatMap(id => products.find(p => p.id === id) ?? []))}</section>}
      </>}

      {page === 'browse' && <><div className="rounded-3xl bg-[#f5eae1] p-5 sm:p-8"><p className="mb-1 text-sm font-extrabold text-[#a22e10]">SHOPPOP MARKETPLACE</p><h1 className="break-words text-3xl font-black tracking-tight sm:text-4xl">{search ? `Results for “${query.trim()}”` : category === 'All deals' ? 'Explore the shop' : category}</h1><p className="mt-2 text-sm text-[#665a53]">Browse real brand listings and Shoppop demo picks.</p></div>{!search && <div className="mt-4">{tiles}</div>}
        <div className="my-4 flex flex-wrap items-end gap-3 rounded-2xl border border-[#eee5dd] bg-white p-3 sm:p-4">
          <label className="grid min-w-0 flex-1 gap-1 text-sm font-bold sm:flex-none">Brand <select className={inputStyle} value={brandFilter} onChange={e => { setBrandFilter(e.target.value); setLimit(16) }}><option value="">All brands</option>{brands.map(brand => <option key={brand}>{brand}</option>)}</select></label>
          <label className="grid min-w-0 flex-1 gap-1 text-sm font-bold sm:flex-none">Price <select className={inputStyle} value={budget} onChange={e => { setBudget(e.target.value); setLimit(16) }}><option value="">Any price</option>{[1500, 3000, 5000, 10000].map(n => <option key={n} value={n}>Up to {money(n)}</option>)}</select></label>
          <label className="grid min-w-0 flex-1 gap-1 text-sm font-bold sm:flex-none">Sort by <select className={inputStyle} value={sort} onChange={e => { setSort(e.target.value); setLimit(16) }}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
          {(brandFilter || budget) && <button onClick={resetFilters} className="min-h-11 rounded-lg px-3 text-sm font-extrabold text-[#a22e10] hover:bg-[#ffebe0]">Clear filters</button>}
        </div>
        <p className="mb-3 text-sm font-bold text-[#665a53]" aria-live="polite">{visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}</p>
        {visibleProducts.length ? productGrid(visibleProducts.slice(0, limit)) : <Empty icon="search" title="No matching products" text="Try another search or browse all deals." action={() => browse('All deals')}/>}
        {visibleProducts.length > limit && <div className="mt-6 grid justify-items-center gap-2"><button className={primary} onClick={() => setLimit(n => n + 16)}>Show more products <Icon name="down" size={17}/></button><p className="text-sm text-[#665a53]">Showing {limit} of {visibleProducts.length}</p></div>}
      </>}
      {page === 'saved' && <><h1 className="mb-5 text-3xl font-black tracking-tight sm:text-4xl">Saved items <span className="text-[#a22e10]">({saved.length})</span></h1>{saved.length ? productGrid(products.filter(p => saved.includes(p.id))) : <Empty icon="heart" title="Keep your favorites close" text="Tap the heart on any product to save it here." action={() => browse('All deals')}/>}</>}
      {page === 'product' && selected && <>
        <button onClick={backFromProduct} className="mb-3 flex min-h-11 items-center gap-2 rounded-lg text-sm font-extrabold text-[#a22e10]"><Icon name="back" size={17}/> Back</button>
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
          <div><ProductImage key={`${selected.id}-${imageIndex}`} product={selected} index={imageIndex} eager className="aspect-square w-full rounded-3xl sm:aspect-[1.23]"/>
            {(selected.images?.length ?? 0) > 1 && <div className="mt-3 flex gap-2">{selected.images?.map((image, i) => <button key={image} aria-label={`View product photo ${i + 1}`} aria-pressed={imageIndex === i} onClick={() => setImageIndex(i)} className={`rounded-xl border-2 p-0.5 ${i === imageIndex ? 'border-[#ae2d10]' : 'border-transparent'}`}><ProductImage product={selected} index={i} className="size-14 rounded-lg"/></button>)}</div>}
          </div>
          <div className="rounded-3xl border border-[#eee5dd] bg-white p-5 sm:p-7">
            <button onClick={() => browse(selected.category)} className="min-h-11 rounded-lg text-sm font-extrabold text-[#a22e10]">{selected.category} <span aria-hidden="true">/</span> {selected.brand ?? 'Shoppop'}</button>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{selected.name}</h1>
            {selected.rating && <p className="mt-3 text-sm text-[#665a53]">★ {selected.rating} · {selected.reviews} sample reviews</p>}
            <p className="mt-4 flex flex-wrap items-baseline gap-2"><strong className="text-3xl font-black">{money(selected.price)}</strong>{selected.price < selected.old && <del className="text-sm text-[#665a53]">{money(selected.old)}</del>}{selected.source && <span className="text-sm text-[#665a53]">Estimated INR price</span>}</p>
            {selected.description && <p className="mt-4 text-sm leading-relaxed text-[#665a53]">{selected.description}</p>}
            {selected.source && <a href={selected.source} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-[#a22e10] underline underline-offset-4">View original listing ({selected.sourcePrice}) <Icon name="arrow" size={16}/></a>}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 rounded-xl border border-[#eae1d9]" aria-label="Quantity"><button aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity(n => Math.max(1, n - 1))} className={`${iconButton} disabled:opacity-50`}><Icon name="minus" size={17}/></button><span className="text-sm font-bold" aria-live="polite">{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity(n => n + 1)} className={iconButton}><Icon name="plus" size={17}/></button></div>
              <button className={`${primary} flex-1`} onClick={() => add(selected, quantity)}>Add to bag <Icon name="bag" size={18}/></button>
              <button className={`${iconButton} bg-[#ffebe0] text-[#a22e10]`} onClick={() => toggle(selected.id)} aria-label={saved.includes(selected.id) ? 'Unsave item' : 'Save item'} aria-pressed={saved.includes(selected.id)}><Icon name="heart" className={saved.includes(selected.id) ? 'fill-current' : ''}/></button>
            </div>
            <button onClick={() => { add(selected, quantity); navigate('checkout') }} className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#e8bcaa] px-3 text-sm font-extrabold text-[#a22e10] hover:bg-[#ffebe0]">Go to demo checkout <Icon name="arrow" size={16}/></button>
            <button onClick={() => setDeliveryOpen(true)} className="mt-4 flex min-h-11 items-center gap-2 text-left text-sm text-[#665a53]"><Icon name="truck" size={19}/>{pin ? `Demo delivery to ${pin}` : 'Set a delivery PIN code'}</button>
          </div>
        </div>
        {related.length > 0 && <section className="mt-8"><h2 className="mb-3 text-2xl font-black tracking-tight">More in {selected.category}</h2>{productGrid(related)}</section>}
      </>}
      {page === 'bag' && <><h1 className="mb-5 text-3xl font-black tracking-tight sm:text-4xl">Your bag <span className="text-[#a22e10]">({bagCount})</span></h1>{bagCount ? <div className="grid items-start gap-5 lg:grid-cols-[1fr_340px]"><div className="space-y-3">{products.filter(p => bag[p.id]).map(p => <article key={p.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#eee5dd] bg-white p-3 sm:gap-5"><button onClick={() => openProduct(p)} aria-label={`View ${p.name}`}><ProductImage product={p} className="size-20 rounded-xl sm:size-24"/></button><div className="min-w-[110px] flex-1"><h2 className="font-extrabold">{p.name}</h2><p className="mt-1 text-sm font-bold">{money(p.price)}</p></div><div className="flex items-center gap-2 rounded-xl border border-[#eae1d9]"><button onClick={() => changeQuantity(p.id, -1)} aria-label={`Remove one ${p.name}`} className={iconButton}><Icon name="minus" size={17}/></button><span className="text-sm font-bold">{bag[p.id]}</span><button onClick={() => changeQuantity(p.id, 1)} aria-label={`Add one ${p.name}`} className={iconButton}><Icon name="plus" size={17}/></button></div></article>)}</div><aside className="rounded-2xl border border-[#eee5dd] bg-white p-5">{summary}<button onClick={() => navigate('checkout')} className={`${primary} mt-5 w-full`}>Continue to checkout <Icon name="arrow" size={17}/></button></aside></div> : <Empty icon="bag" title="Your bag is empty" text="Add something you love and it’ll show up here." action={() => browse('All deals')}/>}</>}
      {page === 'checkout' && <><button onClick={() => navigate('bag')} className="mb-2 flex min-h-11 items-center gap-2 text-sm font-extrabold text-[#a22e10]"><Icon name="back" size={17}/> Back to bag</button><h1 className="mb-5 text-3xl font-black tracking-tight sm:text-4xl">Checkout</h1><form onSubmit={placeOrder} className="grid items-start gap-5 lg:grid-cols-[1fr_340px]"><div className="grid gap-4 rounded-2xl border border-[#eee5dd] bg-white p-5"><h2 className="text-xl font-black">Delivery details</h2><p className="text-sm text-[#665a53]">Demo only. Use sample details; nothing is sent or charged.</p><label className="grid gap-1.5 text-sm font-bold">Name<input required name="name" className={inputStyle} placeholder="Sample Shopper"/></label><label className="grid gap-1.5 text-sm font-bold">Street address<input required name="address" className={inputStyle} placeholder="12 Sample Road"/></label><label className="grid gap-1.5 text-sm font-bold">PIN code<input required name="pin" defaultValue={pin} inputMode="numeric" pattern="[0-9]{6}" className={inputStyle} placeholder="560001"/></label></div><aside className="rounded-2xl border border-[#eee5dd] bg-white p-5">{summary}<button type="submit" className={`${primary} mt-5 w-full`}>Place demo order <Icon name="check" size={17}/></button></aside></form></>}
      {page === 'account' && <><h1 className="text-3xl font-black tracking-tight sm:text-4xl">Your Shoppop</h1><div className="my-5 grid grid-cols-1 gap-3 sm:grid-cols-3">{([{ label: 'Saved items', icon: 'heart', page: 'saved' }, { label: 'Delivery location', icon: 'pin', page: null }, { label: 'Help center', icon: 'help', page: 'help' }] as const).map(item => <button key={item.label} onClick={() => item.page ? navigate(item.page) : setDeliveryOpen(true)} className="flex min-h-14 items-center gap-3 rounded-xl border border-[#eee5dd] bg-white px-4 text-sm font-extrabold hover:bg-[#ffebe0]"><Icon name={item.icon} className="text-[#a22e10]"/>{item.label}<Icon name="arrow" size={16} className="ml-auto"/></button>)}</div><h2 className="text-2xl font-black">Your orders</h2><p className="mt-2 mb-5 text-sm text-[#665a53]">Demo orders are available until you refresh this page.</p>{orders.length ? <div className="grid gap-3">{orders.map(o => <button key={o.id} onClick={() => showOrder(o)} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#eee5dd] bg-white p-5 text-left hover:border-[#e8bcaa]"><span><span className="rounded-md bg-[#e2f2e5] px-2 py-1 text-xs font-extrabold text-[#34683f]">DEMO ORDER PLACED</span><strong className="mt-2 block">{o.id}</strong><span className="mt-1 block text-sm text-[#665a53]">{o.date} · {o.count} {o.count === 1 ? 'item' : 'items'}</span></span><span className="flex items-center gap-3"><strong>{money(o.total)}</strong><Icon name="arrow" size={17}/></span></button>)}</div> : <Empty icon="bag" title="No orders yet" text="Your demo orders will appear here after checkout." action={() => browse('All deals')}/>}</>}
      {page === 'order' && activeOrder && <><button onClick={() => navigate('account')} className="mb-3 flex min-h-11 items-center gap-2 text-sm font-extrabold text-[#a22e10]"><Icon name="back" size={17}/> All orders</button><div className="rounded-3xl bg-[#e2f2e5] p-5 text-[#244e2e] sm:p-8"><Icon name="check" size={28}/><h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Demo order placed</h1><p className="mt-2 text-sm">{activeOrder.id} · {activeOrder.date} · No payment taken</p></div><div className="mt-5 rounded-2xl border border-[#eee5dd] bg-white p-4 sm:p-6"><h2 className="text-xl font-black">Items in this order</h2>{activeOrder.items.map(item => { const product = products.find(p => p.id === item.id); return product && <div key={item.id} className="mt-3 flex items-center gap-3 border-b border-[#eee5dd] pb-3"><button aria-label={`View ${product.name}`} onClick={() => openProduct(product)}><ProductImage product={product} className="size-14 rounded-lg"/></button><div className="min-w-0 flex-1"><p className="text-sm font-bold">{product.name}</p><p className="text-sm text-[#665a53]">Qty {item.quantity}</p></div><strong className="text-sm">{money(product.price * item.quantity)}</strong></div> })}<p className="mt-4 flex justify-between gap-2 font-black"><span>Order total</span><span>{money(activeOrder.total)}</span></p><button onClick={() => { for (const item of activeOrder.items) changeQuantity(item.id, item.quantity); navigate('bag') }} className={`${primary} mt-5`}>Add these items to bag <Icon name="arrow" size={17}/></button></div></>}
      {page === 'help' && <><div className="rounded-3xl bg-[#f5eae1] p-5 sm:p-8"><Icon name="help" size={28} className="text-[#a22e10]"/><h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Help center</h1><p className="mt-2 text-sm text-[#665a53]">What to know about products, prices and demo orders.</p></div><div className="mt-5 grid gap-3">{questions.map(([q, a]) => <details key={q} className="rounded-xl border border-[#eee5dd] bg-white px-4"><summary className="min-h-12 cursor-pointer py-3 font-extrabold">{q}</summary><p className="pb-4 text-sm leading-relaxed text-[#665a53]">{a}</p></details>)}</div></>}
      <footer className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#eee5dd] pt-5"><button onClick={() => navigate('home')} aria-label="Shoppop home" className="min-h-11"><Brand/></button><p className="flex-1 basis-52 text-sm text-[#665a53]">Brand listings link to their original stores. Shoppop checkout is a demo.</p><button onClick={() => navigate('help')} className="flex min-h-11 items-center gap-2 text-sm font-extrabold text-[#a22e10]"><Icon name="help" size={18}/> Help center</button></footer>
    </main>

    <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-[#eee5dd] bg-white px-2 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] lg:hidden">{nav.map(item => { const current = page === item.page || (page === 'checkout' && item.page === 'bag'); return <button key={item.page} aria-current={current ? 'page' : undefined} onClick={() => navigate(item.page)} className={`relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-sm font-bold ${current ? 'text-[#a22e10]' : 'text-[#5d5048]'}`}><span className={`grid h-7 w-11 place-items-center rounded-full ${current ? 'bg-[#ffebe0]' : ''}`}><Icon name={item.icon} size={19}/></span>{item.label}</button> })}</nav>

    {deliveryOpen && <Modal label="Delivery location" onClose={() => setDeliveryOpen(false)}><h2 className="pr-9 text-2xl font-black">Delivery location</h2><p className="mt-2 text-sm text-[#665a53]">Enter a six-digit PIN code to set your location for this preview.</p><form className="mt-5 grid gap-3" onSubmit={event => { event.preventDefault(); setPin(String(new FormData(event.currentTarget).get('location'))); setDeliveryOpen(false); setToast('Delivery location updated') }}><label className="grid gap-2 text-sm font-bold">PIN code<input required name="location" defaultValue={pin} inputMode="numeric" pattern="[0-9]{6}" className={inputStyle} placeholder="560001"/></label><button className={primary}>Save location</button></form></Modal>}
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-30 grid justify-items-center lg:bottom-6">{toast && <span className="rounded-xl bg-[#241b18] px-4 py-3 text-center text-sm font-bold text-white shadow-lg motion-safe:animate-[rise_200ms_ease_both]">{toast}</span>}</div>
  </div>
}
