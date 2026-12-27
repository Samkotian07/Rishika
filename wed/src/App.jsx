import cascade from './assets/florals/blush-cascade.png'
import bouquet from './assets/florals/ivory-bouquet.png'
import lamp from './assets/lamp.svg'
import { WEDDING_DATA as W } from './config/weddingData'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ChevronsDown, Volume2, VolumeX } from 'lucide-react'
import song from './assets/music/walk-of-bride.mp3'
import Lenis from 'lenis'
const WeddingScene = lazy(() => import('./components/WeddingScene'))
const WeddingSections = lazy(() => import('./components/WeddingSections'))

function InvitationMusic() {
  const audio = useRef(null)
  const button = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [blocked, setBlocked] = useState(false)

  function playMusic() {
    audio.current.play().catch(error => {
      if (error.name === 'NotAllowedError' && audio.current?.paused) setBlocked(true)
    })
  }

  useEffect(() => {
    const player = audio.current
    const listeners = new AbortController()
    const start = (event) => {
      if (button.current.contains(event?.target ?? null)) return
      playMusic()
    }
    // Stop retrying once playback starts so a guest's pause always sticks.
    player.addEventListener('play', () => listeners.abort(), { signal: listeners.signal })
    for (const type of ['pointerup', 'click', 'touchend', 'keydown']) {
      window.addEventListener(type, start, { passive: true, signal: listeners.signal })
    }
    start()
    return () => listeners.abort()
  }, [])

  const label = playing ? 'Pause music' : 'Play music'
  return (
    <>
      <audio
        ref={audio}
        src={song}
        autoPlay
        preload="auto"
        onPlay={() => {
          setPlaying(true)
          setBlocked(false)
        }}
        onPause={() => setPlaying(false)}
      />
      {blocked && (
        <button
          type="button"
          className="fixed bottom-[max(2rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-crimson px-5 py-3 text-sm text-cream shadow-lg"
          onClick={playMusic}
        >
          <Volume2 size={17} /> Tap for music
        </button>
      )}
      <button
        ref={button}
        type="button"
        className="fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-40 grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-cream/85 text-crimson shadow-md backdrop-blur"
        aria-label={label}
        title={label}
        onClick={() => {
          const player = audio.current
          if (player.paused) playMusic()
          else player.pause()
        }}
      >
        {playing ? <Volume2 size={19} /> : <VolumeX size={19} />}
      </button>
    </>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  const hero = useRef(), progress = useRef(0), [visible, setVisible] = useState(true)
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    const update = () => {
      const e = hero.current
      if (!e) return
      // Keep the couple visible for two scroll lengths, then reveal the invitation.
      const screensScrolled = -e.getBoundingClientRect().top / Math.max(1, e.offsetHeight / 4)
      progress.current = Math.max(0, Math.min(1, screensScrolled / 2))
      const reveal = Math.min(1, Math.max(0, (screensScrolled - 2) / 0.6))
      e.style.setProperty('--reveal', reveal)
      e.classList.toggle('revealed', reveal > 0.12)
    }
    lenis.on('scroll', update); let id
    const loop = t => { lenis.raf(t); id = requestAnimationFrame(loop) }; id = requestAnimationFrame(loop)
    addEventListener('resize', update); const io = new IntersectionObserver(([x]) => setVisible(x.isIntersecting), { rootMargin: '100px' }); io.observe(hero.current); update()
    return () => { cancelAnimationFrame(id); lenis.destroy(); removeEventListener('resize', update); io.disconnect() }
  }, [])
  return <main className="invitation-page">
    <InvitationMusic />
    <section ref={hero} className="invitation relative h-[400vh] text-[#6E1029]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="portraits absolute inset-0">
          <Suspense fallback={null}>
            <WeddingScene scrollProgressRef={progress} isHeroVisible={visible} onReady={setReady} />
          </Suspense>
          {ready ? (
            <div className="scroll-cue">
              Scroll down
              <ChevronsDown size={17} aria-hidden="true" />
            </div>
          ) : (
            <div role="status" className="absolute inset-0 grid place-content-center justify-items-center gap-4 pointer-events-none">
              <span className="heart-loader" aria-hidden="true">&hearts;</span>
              <p className="font-display text-2xl italic">Loading our invitation&hellip;</p>
            </div>
          )}
        </div>
        <div className="welcome font-display">
          <img className="cascade" src={cascade} alt="" />
          <img className="bouquet" src={bouquet} alt="" />
          <div className="prayer">
            <img src={lamp} alt="" />
            <div>{W.invocations.map(line => <p key={line}>{line}</p>)}</div>
            <img src={lamp} alt="" />
          </div>
          <p className="italic">With our families by our side,</p>
          <h1>Rishika<span>weds</span> Srijith </h1>
          <p>We invite you to bless our marriage.</p>
          <p className="dateline">07 &nbsp; February &nbsp; 2027</p>
        </div>
      </div>
    </section>
    <Suspense fallback={<div className="py-20 text-center text-crimson">Loading invitation…</div>}><WeddingSections /></Suspense>
  </main>
}
