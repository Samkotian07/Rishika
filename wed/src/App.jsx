import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
const WeddingScene = lazy(() => import('./components/WeddingScene'))
const WeddingSections = lazy(() => import('./components/WeddingSections'))

export default function App() {
  const hero = useRef(), heroTitle = useRef(), progress = useRef(0), [visible, setVisible] = useState(true)
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    const update = () => {
      const e = hero.current
      if (!e) return
      const screensScrolled = -e.getBoundingClientRect().top / Math.max(1, innerHeight)
      progress.current = Math.max(0, Math.min(1, -e.getBoundingClientRect().top / Math.max(1, innerHeight)))
      if (heroTitle.current) {
        const fadeIn = Math.min(1, Math.max(0, screensScrolled / 0.1))
        const fadeOut = 1 - Math.min(1, Math.max(0, (screensScrolled - 0.5) / 0.5))
        heroTitle.current.style.opacity = String(fadeIn * fadeOut)
      }
    }
    lenis.on('scroll', update); let id
    const loop = t => { lenis.raf(t); id = requestAnimationFrame(loop) }; id = requestAnimationFrame(loop)
    addEventListener('resize', update); const io = new IntersectionObserver(([x]) => setVisible(x.isIntersecting), { rootMargin: '100px' }); io.observe(hero.current); update()
    return () => { cancelAnimationFrame(id); lenis.destroy(); removeEventListener('resize', update); io.disconnect() }
  }, [])
  return <main>
    <section ref={hero} className="relative h-[150vh] text-[#6E1029]">
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 50% 48%, rgba(255, 241, 230, 0.92) 0%, rgba(255, 241, 230, 0.4) 28%, rgba(255, 241, 230, 0) 56%), linear-gradient(180deg, #f6cdd6 0%, #e9a9b9 100%)',
        }}
      >
        <div className="absolute inset-0"><Suspense fallback={null}><WeddingScene scrollProgressRef={progress} isHeroVisible={visible} /></Suspense></div>
      </div>
      <h1
        ref={heroTitle}
        className="pointer-events-none fixed inset-x-4 top-8 z-20 text-center font-display text-4xl font-semibold text-[#6E1029] opacity-0 sm:top-12 sm:text-5xl"
      >
        Rishika weds Shrijith
      </h1>
    </section>
    <Suspense fallback={<div className="py-20 text-center text-crimson">Loading invitation…</div>}><WeddingSections /></Suspense>
  </main>
}
