import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { barStatus, newYorkNow, type BarStatus } from '@/lib/hours'
import CheezRun from '@/components/home/CheezRun'
import type { Event, MenuItem } from '@/types/database'
import '@/home.css'

// ---- The facts. Change them here and they change everywhere on the page. ----
const BAR = {
  street: '444 7th Ave',
  cityLine: 'Park Slope, Brooklyn',
  zipLine: 'NY 11215',
  phoneDisplay: '(347) 725-4665',
  phoneHref: 'tel:+13477254665',
  email: 'brad@americancheez.com',
  maps: 'https://www.google.com/maps/search/?api=1&query=American+Cheez%2C+444+7th+Ave%2C+Brooklyn%2C+NY+11215',
  instagram: 'https://www.instagram.com/americancheez/',
  teez: 'https://teezbycheez.com',
}

const BAR_HOURS_ROWS = [
  { d: 'Mon–Thu', t: '3pm – 2am' },
  { d: 'Friday', t: '3pm – 4am' },
  { d: 'Saturday', t: '12pm – 4am' },
  { d: 'Sunday', t: '12pm – 2am' },
]

const TEES = [
  { key: 'cheezbk', cap: 'CHEEZ Brooklyn' },
  { key: 'cassette', cap: 'The cassette' },
  { key: 'aviator', cap: 'Aviators' },
  { key: 'parkslope', cap: '...raise your shitty kids' },
  { key: 'sports', cap: 'I suck at sports' },
  { key: 'drinking', cap: 'My drinking, your problem' },
  { key: 'awesome', cap: "I'm with awesome" },
  { key: 'crest', cap: 'The crest' },
]

// Shown on days with nothing on the calendar.
const WEEK = [
  { day: 'Monday', short: 'Mon', filler: 'Just us' },
  { day: 'Tuesday', short: 'Tue', filler: 'Cold ones' },
  { day: 'Wednesday', short: 'Wed', filler: 'Cold ones' },
  { day: 'Thursday', short: 'Thu', filler: 'Pizza & a pint' },
  { day: 'Friday', short: 'Fri', filler: 'Late & loud' },
  { day: 'Saturday', short: 'Sat', filler: 'Open at noon' },
  { day: 'Sunday', short: 'Sun', filler: 'Hair of the dog' },
]
const NY_DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// The standing weekly events. Used for the first paint and if the database
// can't be reached; once the database answers, it is the source of truth.
const STANDING_EVENTS: Event[] = [
  { id: 'standing-trivia', event_name: 'Trivia Night', day_of_week: 'Tuesday', time: '7:30 PM', created_at: '' },
  { id: 'standing-karaoke', event_name: 'Karaoke Night', day_of_week: 'Wednesday', time: '9 PM - 1 AM', created_at: '' },
]

const MARQUEE = ['Dive Bar', 'Hot Pizza', 'Trivia Tuesdays', 'Karaoke Wednesdays', 'Decidedly Uncool']

function money(value: number | string | null | undefined): string {
  const n = Number(value)
  if (!Number.isFinite(n)) return ''
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`
}

interface MenuRow {
  key: string
  name: string
  desc?: string | null
  small: number
  large: number | null
}

function toRow(item: MenuItem): MenuRow {
  return { key: item.id, name: item.name, desc: item.description, small: item.price, large: item.price_large ?? null }
}

/** Left column: plain pizza, toppings, knots. Right column: specialty pies. */
function buildMenu(items: MenuItem[]): { basics: MenuRow[]; specialty: MenuRow[] } {
  const by = (cat: MenuItem['category']) => items.filter((i) => i.category === cat)
  const basics: MenuRow[] = by('pizza').map(toRow)

  const toppings = by('toppings')
  if (toppings.length > 0) {
    const same = (a: number | null | undefined, b: number | null | undefined) =>
      (a == null && b == null) || Number(a) === Number(b)
    const first = toppings[0]
    const onePrice = toppings.every((t) => same(t.price, first.price) && same(t.price_large, first.price_large))
    if (onePrice) {
      basics.push({
        key: 'toppings',
        name: 'Toppings',
        desc: toppings.map((t) => t.name).join(', '),
        small: first.price,
        large: first.price_large ?? null,
      })
    } else {
      basics.push(...toppings.map((t) => ({ ...toRow(t), name: `Add ${t.name.toLowerCase()}` })))
    }
  }

  basics.push(...by('garlic_knots').map(toRow))
  return { basics, specialty: by('specialty').map(toRow) }
}

function MenuLine({ row }: { row: MenuRow }) {
  return (
    <div className="mi">
      <span className="nm">
        {row.name}
        {row.desc ? <span className="ds">{row.desc}</span> : null}
      </span>
      <span className="dot" />
      <span className="pr">
        {row.large != null ? (
          <>
            {money(row.small)}
            <span className="sz">sm</span>
            {money(row.large)}
            <span className="sz">lg</span>
          </>
        ) : (
          money(row.small)
        )}
      </span>
    </div>
  )
}

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>(STANDING_EVENTS)
  const [menuItems, setMenuItems] = useState<MenuItem[] | null>(null)
  const [menuState, setMenuState] = useState<'loading' | 'ready' | 'unavailable'>('loading')
  const [status, setStatus] = useState<BarStatus>(() => barStatus())
  const [today, setToday] = useState<string>(() => NY_DAY_NAMES[newYorkNow().day])

  useEffect(() => {
    const tick = () => {
      setStatus(barStatus())
      setToday(NY_DAY_NAMES[newYorkNow().day])
    }
    const id = window.setInterval(tick, 60_000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    let cancelled = false
    async function load() {
      if (!supabase) {
        setMenuState('unavailable')
        return
      }
      const [eventsRes, menuRes] = await Promise.all([
        supabase.from('events').select('*').order('created_at', { ascending: true }),
        supabase.from('menu_items').select('*').order('created_at', { ascending: true }),
      ])
      if (cancelled) return
      if (!eventsRes.error && eventsRes.data) setEvents(eventsRes.data as Event[])
      if (!menuRes.error && menuRes.data && menuRes.data.length > 0) {
        setMenuItems(menuRes.data as MenuItem[])
        setMenuState('ready')
      } else {
        setMenuState('unavailable')
      }
    }
    load().catch(() => {
      if (!cancelled) setMenuState('unavailable')
    })
    return () => {
      cancelled = true
    }
  }, [])

  const menu = useMemo(() => buildMenu(menuItems ?? []), [menuItems])
  const year = new Date().getFullYear()

  return (
    <div className="cz">
      <nav aria-label="Main">
        <div className="wrap nav">
          <a href="#top" className="brandmini">
            <span className="s">American</span>CHEEZ
          </a>
          <div className="navlinks">
            <a href="#bar">Bar</a>
            <a href="#pizza">Pizza</a>
            <a href="#events">Events</a>
            <a href="#tees">Tees</a>
            <a href="#play">Play</a>
          </div>
          <div className={status.open ? 'openpill' : 'openpill closed'}>{status.label}</div>
        </div>
      </nav>

      <header id="top">
        <div className="wrap hero">
          <div>
            <h1 className="wordmark">
              <span className="am">American</span>
              <span className="cz-word">CHEEZ</span>
            </h1>
            <div className="kicker">Decidedly Uncool · Park Slope, Brooklyn</div>
            <p className="subhero">
              A Park Slope dive. Hot pizza, cold beer, cash loves you back, and a karaoke night that gets out of hand.
              Pull up.
            </p>
            <div className="loc">
              <a href={BAR.maps} target="_blank" rel="noopener noreferrer">
                {BAR.street} · {BAR.cityLine}
              </a>
            </div>
            <div className="ctas">
              <a href="#pizza" className="btn btn-y">
                See the Pizza
              </a>
              <a href="#events" className="btn btn-r">
                This Week
              </a>
              <a href="#tees" className="btn btn-o">
                Teez by Cheez →
              </a>
            </div>
          </div>
          <div className="cover">
            <img
              src="/img/decidedly-uncool.jpg"
              alt="American Cheez record sleeve: Decidedly Uncool"
              width={700}
              height={550}
            />
          </div>
        </div>
      </header>

      <div className="marquee" aria-hidden="true">
        <div className="mtrack">
          {[0, 1].flatMap((copy) =>
            MARQUEE.flatMap((text) => [
              <span key={`${copy}-${text}`}>{text}</span>,
              <span key={`${copy}-${text}-star`} className="star">
                ★
              </span>,
            ])
          )}
        </div>
      </div>

      {/* BAR */}
      <section id="bar">
        <div className="wrap">
          <div className="eyebrow">The Bar</div>
          <h2 className="h2">
            Come as you are,
            <br />
            leave a little worse
          </h2>
          <p className="lead">
            A disco ball that's seen things. Framed parody records on every wall, red string lights, a stiff pour, and
            no one checking if you're cool. This is the room.
          </p>

          <div className="barphotos">
            <figure className="barphoto wide">
              <img
                src="/img/bar-backbar.jpg"
                alt="The back bar at American Cheez, covered in memorabilia"
                width={1600}
                height={1200}
                loading="lazy"
              />
              <figcaption className="barcap">The back bar. Every inch earned.</figcaption>
            </figure>
            <figure className="barphoto tall">
              <img
                src="/img/bar-brad.jpg"
                alt="Brad, the owner, holding two dolls inside the bar"
                width={900}
                height={1200}
                loading="lazy"
              />
              <figcaption className="barcap">Brad, in his natural habitat</figcaption>
            </figure>
          </div>

          <div className="barwrap">
            <div className="card">
              <div className="eyebrow">Hours</div>
              <ul className="hours">
                {BAR_HOURS_ROWS.map((row) => (
                  <li key={row.d}>
                    <span className="d">{row.d}</span>
                    <span className="t">{row.t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <div className="eyebrow">At the bar</div>
              <div className="taps">
                <span className="tap">Draft beer</span>
                <span className="tap">Cans</span>
                <span className="tap">Full bar</span>
                <span className="tap">Well whiskey, neat</span>
                <span className="tap">Shots you'll regret</span>
              </div>
              <p className="note">Cash loves you back.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PIZZA */}
      <section id="pizza">
        <div className="wrap">
          <div className="eyebrow">The Pizza</div>
          <h2 className="h2">Say yes to pizza</h2>
          <p className="lead">Personal pies, small or large, made when you order. No notes.</p>

          {menuState === 'ready' ? (
            <div className="menu">
              <div>
                {menu.basics.map((row) => (
                  <MenuLine key={row.key} row={row} />
                ))}
              </div>
              {menu.specialty.length > 0 ? (
                <div>
                  {menu.specialty.map((row) => (
                    <MenuLine key={row.key} row={row} />
                  ))}
                </div>
              ) : null}
            </div>
          ) : (
            <p className="menunote">
              {menuState === 'loading' ? 'Pulling up the menu…' : "The menu's on the bar. Ask whoever's pouring."}
            </p>
          )}

          <p className="menunote">
            <b>Kitchen:</b> Mon–Wed 5pm – 10:45pm · Thu–Sun 3pm – 11:45pm
          </p>
        </div>
      </section>

      {/* EVENTS */}
      <section id="events">
        <div className="wrap">
          <div className="eyebrow">What's on</div>
          <h2 className="h2">Every week, reliably</h2>
          <div className="week">
            {WEEK.map(({ day, short, filler }) => {
              const todays = events.filter((e) => e.day_of_week === day)
              const classes = ['day', todays.length > 0 ? 'hot' : '', day === today ? 'today' : ''].filter(Boolean).join(' ')
              return (
                <div className={classes} key={day}>
                  <div className="dn">
                    {short}
                    {day === today ? ' · today' : ''}
                  </div>
                  {todays.length > 0 ? (
                    todays.map((e) => (
                      <div key={e.id}>
                        <div className="ev">{e.event_name}</div>
                        <div className="tm">{e.time}</div>
                      </div>
                    ))
                  ) : (
                    <div className="ev sm">{filler}</div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* TEES */}
      <section id="tees">
        <div className="wrap">
          <div className="eyebrow">Also, there's merch</div>
          <h2 className="neon">Teez by Cheez</h2>
          <p className="lead">
            Brad designs these: Park Slope slander, retro logo riffs, warning-label jokes, and a few we won't print
            here. New ones all the time. The full rack lives at <b>teezbycheez.com</b>.
          </p>
          <div className="teesgrid">
            {TEES.map((tee) => (
              <a className="tee" key={tee.key} href={BAR.teez} target="_blank" rel="noopener noreferrer">
                <img src={`/img/tees/${tee.key}.jpg`} alt={`Teez by Cheez shirt: ${tee.cap}`} loading="lazy" />
                <div className="cap">{tee.cap}</div>
              </a>
            ))}
          </div>
          <div className="ctas" style={{ marginTop: 22 }}>
            <a href={BAR.teez} className="btn btn-neon" target="_blank" rel="noopener noreferrer">
              Shop at teezbycheez.com →
            </a>
          </div>
        </div>
      </section>

      {/* PLAY */}
      <section id="play">
        <div className="wrap">
          <div className="eyebrow">Now you're stalling</div>
          <h2 className="h2">Cheez Run</h2>
          <p className="lead">
            Tap, click, or hit space to jump the slice over the empties. See how far you get before last call.
          </p>
          <CheezRun />
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="fgrid">
            <div className="fcol" style={{ maxWidth: 260 }}>
              <div className="brandmini" style={{ fontSize: 24 }}>
                <span className="s">American</span>CHEEZ
              </div>
              <p style={{ marginTop: 8 }}>
                A decidedly uncool dive bar in Park Slope, Brooklyn. Pizza, beer, bad decisions, good company.
              </p>
            </div>
            <div className="fcol">
              <h4>Find us</h4>
              <a href={BAR.maps} target="_blank" rel="noopener noreferrer">
                {BAR.street}
              </a>
              <p>{BAR.cityLine}</p>
              <p>{BAR.zipLine}</p>
              <a href={BAR.phoneHref}>{BAR.phoneDisplay}</a>
            </div>
            <div className="fcol">
              <h4>The week</h4>
              {events.length > 0 ? (
                events.map((e) => (
                  <p key={e.id}>
                    {e.event_name} · {e.day_of_week.slice(0, 3)} {e.time}
                  </p>
                ))
              ) : (
                <p>Cold beer · every day</p>
              )}
              <p>Pizza · while the kitchen's open</p>
            </div>
            <div className="fcol">
              <h4>Elsewhere</h4>
              <a href={BAR.teez} target="_blank" rel="noopener noreferrer">
                teezbycheez.com
              </a>
              <a href={BAR.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a href={`mailto:${BAR.email}`}>Email the bar</a>
            </div>
          </div>
          <div className="fnote">Made in Park Slope · © {year} American Cheez · decidedly uncool</div>
        </div>
      </footer>
    </div>
  )
}
