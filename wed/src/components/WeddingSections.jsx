import { useEffect, useState } from 'react'
import { CalendarPlus, MapPin, ArrowUpRight, ChevronDown } from 'lucide-react'
import { WEDDING_DATA as W } from '../config/weddingData'
import couple from '../assets/haldi-couple.png'
import mehndi from '../assets/Mehndi.png'
import muhurtham from '../assets/Muhurtham.png'
import roses from '../assets/florals/rose-watercolor.png'
import stem from '../assets/florals/crimson-stem.png'
import spray from '../assets/florals/burgundy-spray.png'
import foliage from '../assets/florals/foliage-sprig.png'
import butterfly from '../assets/florals/crimson-butterfly.png'
import silk from '../assets/florals/fluid-butterfly.png'
import rose from '../assets/roses/Preserved Burgundy Rose.jpg'

const Card = ({ children, className = '', solid = false }) => (
  <div className={(solid ? '' : 'rosy-card ') + 'rounded-3xl p-6 sm:p-10 ' + className}>
    {children}
  </div>
)

const guide = {
  Kasaragod: [
    ['Bekal Fort', 'Walk the ramparts for sweeping views of the Arabian Sea.'],
    ['Ananthapura Lake Temple', 'Pause by the water at this temple set in a lake.'],
    ['Chandragiri Fort', 'Look out over the river as it winds towards the coast.'],
    ['Kasaragod Backwaters', 'Take a slow boat ride past the palms of Valiyaparamba.','Valiyaparamba Backwaters'],
  ],
  Mangalore: [
    ['Panambur Beach', 'Spend an evening by the waves with a beachside snack.'],
    ['Kudroli Gokarnath Temple', 'Take in the golden towers and colourful sculptures.'],
    ['Mangaladevi Temple', 'Visit the shrine that gave the city its name.'],
    ['Tannirbhavi Beach', 'Bring a book for a quiet afternoon on the sand.'],
    ['Coastal favourites', 'Try a spicy ghee roast, then cool off with a Gadbad sundae at Pabbas.', 'Pabbas'],
  ],
}
function Explore() {
  const [open, setOpen] = useState(false)
  return (
    <section id="explore" className="relative mx-auto max-w-5xl">
      <img src={silk} alt="" loading="lazy" className="mx-auto w-16" />
      <h2 className="mt-3 text-center font-display text-4xl text-crimson sm:text-5xl">
        New to Kasaragod or Mangalore?
      </h2>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="visitor-guide"
        onClick={() => setOpen(value => !value)}
        className="mx-auto mt-5 flex items-center gap-2 rounded-full bg-crimson px-6 py-3 text-sm text-white shadow-rosy hover:bg-crimson-light"
      >
        {open ? 'Hide local guide' : 'Explore local favourites'}
        <ChevronDown size={18} aria-hidden="true" className={open ? 'rotate-180' : ''} />
      </button>
      <div id="visitor-guide" hidden={!open} className={open ? 'relative mt-12 grid gap-6 md:grid-cols-2' : ''}>
        <img src={spray} alt="" loading="lazy" className="accent left-0 bottom-0" />
        <img src={foliage} alt="" loading="lazy" className="accent right-0 top-0" />
        {Object.entries(guide).map(([city, places]) => (
          <Card key={city}>
            <h3 className="font-display text-4xl italic text-crimson">{city}</h3>
            <ul className="mt-3 divide-y divide-crimson/15">
              {places.map(([name, description, location]) => (
                <li key={name}>
                  <a className="block py-4 hover:text-crimson" target="_blank" rel="noreferrer"
                    href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((location || name) + ', ' + city)}>
                    <span className="flex items-center justify-between gap-3 font-display text-2xl font-semibold">
                      {name}<ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed">{description}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        ))}
        <Card className="text-center text-crimson md:col-span-2">
          <h3 className="font-display text-3xl">Need help planning your visit?</h3>
          <p className="mt-2 text-sm text-ink">Call Sam or Amshu for more details.</p>
          <div className="mt-3 flex flex-wrap justify-center gap-x-8">
            <a className="py-3 font-semibold underline underline-offset-4" href="tel:+917306075880">
              Sam · 7306075880
            </a>
            <a className="py-3 font-semibold underline underline-offset-4" href="tel:+917975423150">
              Amshu · 7975423150
            </a>
          </div>
        </Card>
      </div>
    </section>
  )
}
function Countdown() {
  const [n, setN] = useState(() => Date.now())
  useEffect(() => {
    const i = setInterval(() => setN(Date.now()), 1000)
    return () => clearInterval(i)
  }, [])
  const s = Math.max(0, Math.floor((new Date(W.countdownTargetISO) - n) / 1000))
  const units = [
    ['Days', Math.floor(s / 86400)],
    ['Hours', Math.floor(s / 3600) % 24],
    ['Minutes', Math.floor(s / 60) % 60],
    ['Seconds', s % 60],
  ]
  return (
    <div className="mt-7 grid grid-cols-4 gap-2">
      {units.map(([l, v]) => (
        <div
          key={l}
          className="rounded-xl border border-petal-soft/70 bg-white/40 py-3 text-center"
        >
          <b className="block font-display text-3xl text-crimson">
            {String(v).padStart(2, '0')}
          </b>
          <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-ink-muted">
            {l}
          </span>
        </div>
      ))}
    </div>
  )
}

function calendar() {
  const a = document.createElement('a')
  const b = new Blob(
    [
      'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nDTSTART:20270207T053000Z\r\nSUMMARY:Srijith & Rishika Wedding\r\nLOCATION:Alliance Convention Hall, Seethangoli\r\nEND:VEVENT\r\nEND:VCALENDAR',
    ],
    { type: 'text/calendar' }
  )
  a.href = URL.createObjectURL(b)
  a.download = 'Srijith-Rishika-Wedding.ics'
  a.click()
  URL.revokeObjectURL(a.href)
}

export default function WeddingSections() {
  return (
    <div className="invitation-details overflow-clip space-y-16 px-4 py-20 sm:px-6">
      <section className="relative mx-auto max-w-4xl text-center">
        <img src={roses} className="accent left-0 -top-8" alt="" />
        <Card className="relative">
          <img src={butterfly} alt="" className="absolute -top-6 right-5 w-16" />
          <h2 className="mt-2 font-display text-4xl text-crimson">
            With love from our family
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-ink">
            {W.hosts}
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-petal-soft/70 bg-white/25 p-5">
              <b className="text-crimson">Bride</b>
              <p className="mt-2 font-display text-3xl font-semibold text-crimson">{W.bride}</p>
            </div>
            <div className="rounded-2xl border border-petal-soft/70 bg-white/25 p-5">
              <b className="text-crimson">Groom</b>
              <p className="mt-2 font-display text-3xl font-semibold text-crimson">{W.groom}</p>
            </div>
          </div>
        </Card>
      </section>

      <section className="relative mx-auto max-w-2xl text-center">
        <img src={stem} alt="" className="accent right-0 top-0" loading="lazy" />
        <Card className="relative z-10">
          <p className="text-xs uppercase tracking-[.25em] text-gold-rose">
            Save the date
          </p>
          <h2 className="mt-1 font-display text-4xl text-crimson">{W.date}</h2>
          <p className="mt-2 text-ink">{W.muhurtham}</p>
          <Countdown />
          <button
            onClick={calendar}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-3 text-sm text-white transition-colors hover:bg-crimson-light"
          >
            <CalendarPlus size={16} />
            Add to calendar
          </button>
        </Card>
      </section>

      <section className="relative mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {/* The white backdrops have nearly equal RGB channels. Weight blue
            most heavily to keep the warmer ivory and gold details opaque. */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <filter id="ceremony-cutout" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 -2 -8 0 9.8" result="matte" />
              <feComposite in="SourceGraphic" in2="matte" operator="in" />
            </filter>
          </defs>
        </svg>
        {W.events.map(e => (
          <Card key={e.id} className={'ceremony ' + e.id}>
            <img src={e.id === 'haldi' ? couple : e.id === 'mehndi' ? mehndi : muhurtham} className={e.id === 'haldi' ? '' : 'ceremony-art'} alt="" loading="lazy" />
            <h2 className="font-display text-4xl font-semibold">{e.title}</h2>
            {e.date && (
              <time dateTime={e.date} className="mt-2 block font-display text-2xl font-semibold">
                {new Date(e.date).toLocaleDateString('en-GB', { dateStyle: 'full', timeZone: 'UTC' })}
              </time>
            )}
            <p className="my-3">{e.venue || W.venue}</p>
            {e.time && <p>{e.time}</p>}
            {e.dressCode && <p className="dress mt-3">Dress code &middot; {e.dressCode}</p>}
          </Card>
        ))}
      </section>

      <section className="relative mx-auto max-w-5xl">
        <Card className="relative z-10 grid gap-7 lg:grid-cols-2">
          <div>
            <MapPin className="text-crimson" />
            <h2 className="mt-3 font-display text-4xl text-crimson">
              {W.venue}
            </h2>
            <p className="mt-3 text-ink">
              {W.date}
              <br />
              {W.muhurtham}
            </p>
            <a
              className="mt-6 inline-block rounded-full bg-crimson px-5 py-3 text-sm text-white transition-colors hover:bg-crimson-light"
              href={W.mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Get directions
            </a>
          </div>
          <iframe
            title="Venue map"
            loading="lazy"
            className="min-h-64 w-full rounded-2xl border-0"
            src={W.mapEmbedUrl}
          />
        </Card>
      </section>

      <section className="relative mx-auto max-w-2xl text-center">
        <Card
          solid
          className="relative z-10 bg-gradient-to-br from-crimson to-crimson-dark text-white"
        >
          <p className="font-display text-4xl italic text-cream">
            “{W.blessingNote}”
          </p>
          <p className="mt-5 text-sm text-petal-mist">
            With best compliments from
          </p>
          <p className="mt-1 whitespace-pre-line text-white">{W.bestCompliments}</p>
        </Card>
      </section>

      <Explore />

      <footer className="py-8 text-center">
        <img src={rose} alt="" loading="lazy" className="mx-auto mb-4 w-12 mix-blend-multiply" />
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold bg-crimson font-display text-xl text-gold-soft shadow-rosy">
          {W.monogram}
        </div>
        <p className="mt-4 font-display text-3xl text-crimson">
          {W.heroNames}
        </p>
      </footer>
    </div>
  )
}

