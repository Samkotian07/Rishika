import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
const WeddingScene = lazy(() => import('./components/WeddingScene'))
const WeddingSections = lazy(() => import('./components/WeddingSections'))

export default function App() {
  const hero = useRef(), progress = useRef(0), [visible, setVisible] = useState(true)
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    const update = () => { const e = hero.current; if (e) progress.current = Math.max(0, Math.min(1, -e.getBoundingClientRect().top / Math.max(1, e.offsetHeight - innerHeight))) }
    lenis.on('scroll', update); let id
    const loop = t => { lenis.raf(t); id = requestAnimationFrame(loop) }; id = requestAnimationFrame(loop)
    addEventListener('resize', update); const io = new IntersectionObserver(([x]) => setVisible(x.isIntersecting), { rootMargin: '100px' }); io.observe(hero.current); update()
    return () => { cancelAnimationFrame(id); lenis.destroy(); removeEventListener('resize', update); io.disconnect() }
  }, [])
  return <main>
    <section ref={hero} className="relative h-[250vh] text-[#6E1029]">
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient(to bottom, transparent 82%, #FBF7EC 100%), radial-gradient(ellipse at 50% 42%, #FBF7EC 0%, transparent 55%), linear-gradient(to bottom, #DCE5D4 0%, #A9BC9F 100%)',
        }}
      >
        <div className="absolute inset-0"><Suspense fallback={null}><WeddingScene scrollProgressRef={progress} isHeroVisible={visible} /></Suspense></div>
      </div>
    </section>
    <Suspense fallback={<div className="py-20 text-center text-crimson">Loading invitation…</div>}><WeddingSections /></Suspense>
  </main>
}
