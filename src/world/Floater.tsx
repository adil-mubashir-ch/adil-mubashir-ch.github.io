import { useEffect, useRef } from 'react'
import { astronaut, cat } from './props'

/** The cat, small and idle, somewhere on a learning page. */
export function Floater({ who }: { who: 'astronaut' | 'cat' }) {
  const el = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = el.current!, c = cv.getContext('2d')!, calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0, last = 0, seen = true
    const draw = (t: number) => {
      c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 150, 110)
      if (who === 'astronaut') { c.translate(70, 62); c.rotate(-.18 + Math.sin(t * .5) * .12); astronaut(c, t) }
      else { c.translate(75, 106); cat(c, { step: 0, moving: false, air: 0, t, look: 0 }) }
    }
    draw(1)
    if (calm) return
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting }); io.observe(cv)
    const loop = (now: number) => { if (seen && now - last > 30) { last = now; draw(now / 1000) } raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [who])
  return <canvas className={`floater ${who}`} ref={el} width="300" height="220" aria-hidden="true" />
}
