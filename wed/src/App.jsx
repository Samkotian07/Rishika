import cascade from './assets/florals/blush-cascade.png'
import bouquet from './assets/florals/ivory-bouquet.png'
import lamp from './assets/lamp.svg'
import { WEDDING_DATA as W } from './config/weddingData'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
const WeddingScene = lazy(() => import('./components/WeddingScene'))
const WeddingSections = lazy(() => import('./components/WeddingSections'))

export default function App() {
  const [ready, setReady] = useState(false)
  const hero = useRef(), progress = useRef(0), [visible, setVisible] = useState(true)
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    const update = () => {
      const e = hero.current
      if (!e) return
      const screensScrolled = -e.getBoundingClientRect().top / Math.max(1, innerHeight)
      progress.current = Math.max(0, Math.min(1, screensScrolled))
      const reveal = Math.min(1, Math.max(0, screensScrolled / 0.46))
      e.style.setProperty('--reveal', reveal)
      e.classList.toggle('revealed', screensScrolled > 0.08)
    }
    lenis.on('scroll', update); let id
    const loop = t => { lenis.raf(t); id = requestAnimationFrame(loop) }; id = requestAnimationFrame(loop)
    addEventListener('resize', update); const io = new IntersectionObserver(([x]) => setVisible(x.isIntersecting), { rootMargin: '100px' }); io.observe(hero.current); update()
    return () => { cancelAnimationFrame(id); lenis.destroy(); removeEventListener('resize', update); io.disconnect() }
  }, [])
  return <main>
    <section ref={hero} className="invitation relative h-[160vh] text-[#6E1029]">
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 50% 48%, rgba(255, 241, 230, 0.92) 0%, rgba(255, 241, 230, 0.4) 28%, rgba(255, 241, 230, 0) 56%), linear-gradient(180deg, #f6cdd6 0%, #e9a9b9 100%)',
        }}
      >
        <div className="portraits absolute inset-0">
          <Suspense fallback={null}>
            <WeddingScene scrollProgressRef={progress} isHeroVisible={visible} onReady={setReady} />
          </Suspense>
          {!ready && (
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
          <h1>Rishika <span>weds</span> Srijith</h1>
          <p>We invite you to bless our marriage.</p>
          <p className="dateline">07 &nbsp; February &nbsp; 2027</p>
        </div>
      </div>
    </section>
    <Suspense fallback={<div className="py-20 text-center text-crimson">Loading invitation…</div>}><WeddingSections /></Suspense>
  </main>
}
