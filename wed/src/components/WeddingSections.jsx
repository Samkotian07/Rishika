import { useEffect, useState } from 'react'
import { CalendarPlus, MapPin, Send } from 'lucide-react'
import { WEDDING_DATA as W } from '../config/weddingData'
import sectionArtwork from '../assets/images.png'

const Card = ({ children, className = '', solid = false }) => (
  <div
    className={`${solid ? '' : 'rosy-card'} rounded-3xl border border-gold/40 p-7 shadow-rosy sm:p-10 ${className}`}
  >
    {children}
  </div>
)

// The supplied transparent PNG is reused as a quiet, responsive decorative layer.
// It remains behind interactive content and is hidden on compact screens where it
// would compete with the invitation copy.
const SectionArtwork = ({ className = '' }) => (
  <img
    src={sectionArtwork}
    alt=""
    aria-hidden="true"
    className={`section-artwork pointer-events-none absolute block select-none object-contain opacity-18 mix-blend-multiply lg:opacity-40 ${className}`}
  />
)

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
          className="rounded-xl border border-petal-soft/70 bg-cream/90 p-3 text-center"
        >
          <b className="block font-display text-3xl text-crimson">
            {String(v).padStart(2, '0')}
          </b>
          <span className="text-[10px] uppercase tracking-wider text-ink-muted">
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
  const [form, setForm] = useState({
    name: '',
    contact: '',
    guests: '1',
    attending: 'yes',
    dietaryNotes: '',
  })
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    const valid =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact) ||
      form.contact.replace(/\D/g, '').length >= 7
    if (form.name.trim().length < 2 || !valid) {
      setMsg('Please enter your name and a valid phone or email.')
      return
    }
    setBusy(true)
    try {
      if (!W.rsvpEndpoint) throw Error()
      const r = await fetch(W.rsvpEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!r.ok) throw Error()
      setMsg('Thank you — your RSVP has been saved.')
    } catch {
      setMsg('Unable to save RSVP. Please try again later.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div
      className="space-y-16 px-4 py-20 sm:px-6"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 50% 18%, rgba(255, 241, 230, 0.55) 0%, transparent 60%), linear-gradient(180deg, #e9a9b9 0%, #f6cdd6 45%, #e9a9b9 100%)',
      }}
    >
      <section className="relative mx-auto max-w-4xl text-center">
        <SectionArtwork className="-left-64 -top-44 h-[34rem] w-[34rem] -rotate-12" />
        <Card className="relative z-10">
          <div className="font-display text-lg text-crimson">
            {W.invocations.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </div>
          <h2 className="mt-6 font-display text-4xl text-crimson">
            With love from our family
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-ink">
            {W.hosts}
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-petal-soft/70 bg-cream/65 p-5">
              <b className="text-crimson">Bride</b>
              <p className="mt-1 text-ink">{W.bride}</p>
            </div>
            <div className="rounded-2xl border border-petal-soft/70 bg-cream/65 p-5">
              <b className="text-crimson">Groom</b>
              <p className="mt-1 text-ink">{W.groom}</p>
            </div>
          </div>
        </Card>
      </section>

      <section className="relative mx-auto max-w-2xl text-center">
        <SectionArtwork className="-right-80 -top-40 h-[32rem] w-[32rem] rotate-12" />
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

      <section className="relative mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        <SectionArtwork className="-left-72 -bottom-52 h-[35rem] w-[35rem] rotate-[18deg]" />
        {W.events.map((e) => (
          <Card
            key={e.id}
            className={`relative z-10 ${e.id === 'haldi' ? 'border-2 border-haldi' : ''}`}
          >
            <span
              className="rounded-full px-3 py-1 text-xs font-bold"
              style={{
                background: e.color || '#FCE4EC',
                color: e.color ? '#5f4600' : '#6E1029',
              }}
            >
              {e.id === 'haldi' ? 'Mustard Yellow' : 'Wedding ceremony'}
            </span>
            <h2 className="mt-5 font-display text-4xl text-crimson">
              {e.title}
            </h2>
            {e.time && <p className="mt-3 text-ink">{e.time}</p>}
          </Card>
        ))}
      </section>

      <section className="relative mx-auto max-w-5xl">
        <SectionArtwork className="-right-72 -top-64 h-[42rem] w-[42rem] -rotate-6" />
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
        <SectionArtwork className="-left-72 -top-64 h-[37rem] w-[37rem] rotate-6" />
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
          <p className="mt-1 text-white">{W.bestCompliments}</p>
        </Card>
      </section>

      <section className="relative mx-auto max-w-2xl">
        <SectionArtwork className="-right-72 -bottom-60 h-[38rem] w-[38rem] -rotate-12" />
        <Card className="relative z-10">
          <h2 className="text-center font-display text-4xl text-crimson">RSVP</h2>
          <form onSubmit={submit} className="mt-7 space-y-4">
            {[
              ['name', 'Name'],
              ['contact', 'Phone or email'],
              ['guests', 'Guests'],
            ].map(([k, l]) => (
              <label className="block text-sm font-medium text-ink" key={k}>
                {l}
                <input
                  required={k !== 'guests'}
                  type={k === 'guests' ? 'number' : 'text'}
                  min="1"
                  value={form[k]}
                  onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-crimson/20 bg-cream/85 p-3 text-ink focus:outline-none focus:ring-2 focus:ring-crimson/35"
                />
              </label>
            ))}
            <label className="block text-sm font-medium text-ink">
              Attending
              <select
                value={form.attending}
                onChange={(e) =>
                  setForm({ ...form, attending: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-crimson/20 bg-cream/85 p-3 text-ink focus:outline-none focus:ring-2 focus:ring-crimson/35"
              >
                <option value="yes">Joyfully attending</option>
                <option value="no">With blessings</option>
              </select>
            </label>
            <label className="block text-sm font-medium text-ink">
              Dietary notes
              <textarea
                value={form.dietaryNotes}
                onChange={(e) =>
                  setForm({ ...form, dietaryNotes: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-crimson/20 bg-cream/85 p-3 text-ink focus:outline-none focus:ring-2 focus:ring-crimson/35"
              />
            </label>
            <button
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-crimson p-4 text-white transition-colors hover:bg-crimson-light disabled:opacity-60"
            >
              <Send size={16} />
              {busy ? 'Saving…' : 'Confirm RSVP'}
            </button>
            {msg && <p className="text-center text-sm text-crimson">{msg}</p>}
          </form>
        </Card>
      </section>

      <footer className="py-8 text-center">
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
