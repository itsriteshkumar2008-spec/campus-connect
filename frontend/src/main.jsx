import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowRight, ArrowUpRight, Bookmark, CalendarDays, Check, ChevronDown, Compass, Search, Sparkles, Users, X } from 'lucide-react'
import './styles.css'

const API = '/api'
const STUDENTS = [
  { id: '22222222-2222-2222-2222-222222222222', name: 'Student 1', initials: 'S1' },
  { id: '33333333-3333-3333-3333-333333333333', name: 'Student 2', initials: 'S2' },
]
const PREVIEW = [
  { id: '550e8400-e29b-41d4-a716-446655440000', title: 'AI Build Night', capacity: 50, status: 'open', category: 'Tech', description: 'A hands-on night to prototype with AI, meet curious builders, and ship something fun.', symbol: '✳', date: 'THU, OCT 24', time: '6:30 PM', venue: 'Innovation Lab' },
  { id: '550e8400-e29b-41d4-a716-446655440001', title: 'Robotics Sprint', capacity: 30, status: 'open', category: 'Tech', description: 'Team up, bring a bot to life, and put your ideas to the test in one fast-paced day.', symbol: '⌘', date: 'SAT, OCT 26', time: '10:00 AM', venue: 'Engineering Hall' },
  { id: '550e8400-e29b-41d4-a716-446655440002', title: 'Open Source Jam', capacity: 100, status: 'open', category: 'Creative', description: 'Pick an issue, find your crew, and make your first contribution to open source.', symbol: '↗', date: 'MON, OCT 28', time: '5:00 PM', venue: 'The Commons' },
  { id: 'local-design', title: 'Design for Good', capacity: 24, status: 'open', category: 'Creative', description: 'Turn a small campus challenge into a thoughtful design that makes a real difference.', symbol: '✳', date: 'WED, OCT 30', time: '4:00 PM', venue: 'Studio 02' },
  { id: 'local-welcome', title: 'Campus Welcome Picnic', capacity: 80, status: 'open', category: 'Community', description: 'Good food, new friends, and a relaxed afternoon on the green.', symbol: '♡', date: 'FRI, NOV 01', time: '2:00 PM', venue: 'The Green' },
  { id: 'local-career', title: 'Startup Stories', capacity: 40, status: 'open', category: 'Career', description: 'Hear honest stories from alumni building their own thing, then ask them anything.', symbol: '↗', date: 'TUE, NOV 05', time: '6:00 PM', venue: 'Founders Lounge' },
]
const THEMES = ['lilac', 'peach', 'mint', 'lemon', 'sky', 'rose']
const CATEGORIES = ['All events', 'Tech', 'Creative', 'Community', 'Career']

async function api(path, options = {}) {
  const response = await fetch(`${API}${path}`, { headers: { 'Content-Type': 'application/json' }, ...options })
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.detail || 'Something went wrong. Please try again.')
  }
  return response.json()
}

function App() {
  const [student, setStudent] = useState(STUDENTS[0])
  const [events, setEvents] = useState([])
  const [registrations, setRegistrations] = useState([])
  const [filter, setFilter] = useState('All events')
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState('')
  const [demo, setDemo] = useState(false)
  const [busy, setBusy] = useState('')
  const [activeTab, setActiveTab] = useState('explore')

  async function load() {
    try {
      const [allEvents, mine] = await Promise.all([api('/events'), api(`/users/${student.id}/registrations`)])
      const descriptions = Object.fromEntries(PREVIEW.map((event) => [event.id, event]))
      setEvents(allEvents.map((event) => ({ ...descriptions[event.id], ...event, description: descriptions[event.id]?.description || 'Join students from across campus for a great event.', category: descriptions[event.id]?.category || 'Campus', symbol: descriptions[event.id]?.symbol || '✳' })))
      setRegistrations(mine)
      setDemo(false)
      setNotice('')
    } catch {
      setEvents(PREVIEW)
      setRegistrations(JSON.parse(localStorage.getItem(`campus-registrations-${student.id}`) || '[]'))
      setDemo(true)
      setNotice('Preview mode · Connect the backend to sync events and registrations.')
    }
  }

  useEffect(() => { load() }, [student.id])

  const visibleEvents = useMemo(() => events.filter((event) =>
    (filter === 'All events' || event.category === filter) &&
    `${event.title} ${event.description} ${event.category}`.toLowerCase().includes(query.toLowerCase())
  ), [events, filter, query])
  const myEvents = registrations.map((registration) => events.find((event) => event.id === registration.event_id)).filter(Boolean)

  async function toggle(event) {
    const isRegistered = registrations.some((registration) => registration.event_id === event.id)
    setBusy(event.id)
    setNotice('')
    try {
      if (demo) {
        const next = isRegistered ? registrations.filter((registration) => registration.event_id !== event.id) : [...registrations, { event_id: event.id }]
        setRegistrations(next)
        localStorage.setItem(`campus-registrations-${student.id}`, JSON.stringify(next))
      } else {
        await api(`/events/${event.id}/register?user_id=${student.id}`, { method: isRegistered ? 'DELETE' : 'POST' })
        setRegistrations(await api(`/users/${student.id}/registrations`))
      }
    } catch (error) { setNotice(error.message) }
    finally { setBusy('') }
  }

  return <>
    <header className="topbar">
      <a className="brand" href="#top" onClick={() => setActiveTab('explore')}><span className="brand-mark">c.</span><span>campus<span>connect</span></span></a>
      <nav className="main-nav" aria-label="Main navigation">
        <a className={activeTab === 'explore' ? 'selected' : ''} href="#explore" onClick={() => setActiveTab('explore')}><Compass size={16}/> Discover</a>
        <a className={activeTab === 'plans' ? 'selected' : ''} href="#my-plans" onClick={() => setActiveTab('plans')}><Bookmark size={16}/> My plans <span className="nav-count">{registrations.length}</span></a>
      </nav>
      <div className="profile"><span className="profile-status"/><span className="profile-avatar">{student.initials}</span><label className="sr-only" htmlFor="student">Choose student</label><select id="student" value={student.id} onChange={(e) => setStudent(STUDENTS.find((person) => person.id === e.target.value))}>{STUDENTS.map((person) => <option value={person.id} key={person.id}>{person.name}</option>)}</select><ChevronDown size={14}/></div>
    </header>
    <main id="top">
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-star">✳</span> YOUR CAMPUS, IN FULL COLOR</div><h1>Good things<br/>happen <em>together.</em></h1><p>Meet your people, try a new thing, or follow that one idea. Your next campus story starts here.</p><a href="#explore" className="hero-cta">Find your next thing <ArrowDown size={16}/></a><div className="social-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><b>Small plans, big energy.</b><small>Made by students, for students.</small></div></div></div>
        <div className="hero-art" aria-label="Illustration celebrating campus community"><div className="sunburst">✳</div><div className="orbit-line orbit-a"/><div className="orbit-line orbit-b"/><div className="hero-note note-one">make<br/><strong>something</strong></div><div className="hero-note note-two"><span>✦</span><br/>your people<br/>are here</div><div className="hero-sticker sticker-one">GOOD<br/>VIBES ONLY</div><div className="hero-sticker sticker-two">✳</div><div className="hero-figure"><div className="figure-head"/><div className="figure-body"/><div className="figure-arm arm-left"/><div className="figure-arm arm-right"/><div className="figure-leg leg-left"/><div className="figure-leg leg-right"/></div><div className="art-caption">A LITTLE CURIOSITY GOES A LONG WAY <ArrowUpRight size={14}/></div></div>
      </section>
      <section className="ticker" aria-label="CampusConnect values"><div><span>MEET</span> ✳ <span>MAKE</span> ✳ <span>WANDER</span> ✳ <span>BELONG</span> ✳ <span>MEET</span> ✳ <span>MAKE</span> ✳ <span>WANDER</span> ✳ <span>BELONG</span></div></section>
      <section className="events-section" id="explore">
        <div className="section-heading"><div><div className="eyebrow">THE GOOD STUFF</div><h2>Find your <em>next thing.</em></h2><p>There’s a little something happening for everyone.</p></div><div className="event-total"><strong>{events.length.toString().padStart(2, '0')}</strong><span>WAYS TO<br/>SHOW UP</span></div></div>
        {notice && <div className="notice" role="status"><span>{demo ? '✳' : '!'}</span>{notice}<button aria-label="Dismiss notice" onClick={() => setNotice('')}><X size={16}/></button></div>}
        <div className="toolbar"><div className="filters" role="group" aria-label="Filter events">{CATEGORIES.map((category) => <button key={category} className={filter === category ? 'filter active' : 'filter'} onClick={() => setFilter(category)}>{category}</button>)}</div><label className="search"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find your thing..." aria-label="Search events"/>{query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={14}/></button>}</label></div>
        {visibleEvents.length ? <div className="event-grid">{visibleEvents.map((event) => {
          const registered = registrations.some((registration) => registration.event_id === event.id)
          const isFull = event.status === 'closed'
          const index = events.indexOf(event)
          return <article className="event-card" key={event.id}><div className={`event-art ${THEMES[index % THEMES.length]}`}><span className="event-category">{event.category}</span><span className="event-symbol">{event.symbol}</span><span className="event-art-label">CAMPUS<br/>CLUB Nº{String(index + 1).padStart(2, '0')}</span><span className="event-date"><CalendarDays size={13}/>{event.date || 'COMING UP'}</span></div><div className="event-content"><div className="event-meta"><span>{event.time || 'ALL DAY'}</span><i/> {event.venue || 'Campus'}</div><h3>{event.title}</h3><p>{event.description}</p><div className="card-bottom"><span className="capacity"><span className={isFull ? 'capacity-dot full' : 'capacity-dot'}/>{isFull ? 'All spots filled' : `${event.capacity} spots to make it happen`}</span><button disabled={busy === event.id || (isFull && !registered)} className={`register ${registered ? 'registered' : ''}`} onClick={() => toggle(event)}>{busy === event.id ? 'One sec…' : registered ? <><Check size={14}/> You’re in</> : isFull ? 'All full' : <>Count me in <ArrowRight size={15}/></>}</button></div></div></article>
        })}</div> : <div className="empty"><span>✳</span><h3>No plans match that one.</h3><p>Try another search or category and see what turns up.</p></div>}
      </section>
      <section className="plans-section" id="my-plans"><div className="plans-intro"><div className="eyebrow">LOCKED IN</div><h2>Your next<br/><em>good story.</em></h2><p>All the plans you’ve said yes to, in one little place.</p><div className="plans-spark">✳</div></div><div className="plans-list"><div className="plans-list-head"><span>ON YOUR CALENDAR</span><span>{myEvents.length} {myEvents.length === 1 ? 'PLAN' : 'PLANS'}</span></div>{myEvents.length ? myEvents.map((event, index) => <div className="plan-row" key={event.id}><span className={`plan-index ${THEMES[events.indexOf(event) % THEMES.length]}`}>{String(index + 1).padStart(2, '0')}</span><div className="plan-details"><b>{event.title}</b><span>{event.date || 'Coming up'} · {event.time || 'Campus'}</span></div><button className="cancel-plan" onClick={() => toggle(event)} aria-label={`Cancel ${event.title}`}><X size={16}/></button></div>) : <div className="plans-empty"><span>✦</span><b>Your calendar is an open invitation.</b><p>When an event catches your eye, save yourself a spot.</p><a href="#explore" onClick={() => setActiveTab('explore')}>See what’s happening <ArrowRight size={15}/></a></div>}</div></section>
      <footer><a className="brand" href="#top"><span className="brand-mark">c.</span><span>campus<span>connect</span></span></a><p>Go make a good story. <Sparkles size={14}/></p><span className="footer-year">A LITTLE MORE TOGETHER · 2026</span></footer>
    </main>
  </>
}

createRoot(document.getElementById('root')).render(<App />)
