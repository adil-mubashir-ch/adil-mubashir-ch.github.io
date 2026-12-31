import { useEffect, useRef } from 'react'
import { cat, dot, line, path, type Pen } from './props'

const L1 = 118, L2 = 104, H = 330

/** A two-joint arm that works out its own angles to reach the pointer, dangling yarn over the cat. */
export function Arm() {
  const el = useRef<HTMLCanvasElement>(null), read = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const cv = el.current!, c = cv.getContext('2d')!, p: Pen = { c, ink: false }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0, last = 0, seen = true, w = 0, d = 1, aim: { x: number; y: number; at: number } | null = null
    let hx = 90, hy = -170, sway = 0, said = 0
    const size = () => { d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; cv.width = w * d; cv.height = H * d; draw(performance.now() / 1000, 0) }
    const draw = (t: number, dt: number) => {
      const bx = w * .36, by = H - 34
      // where to: the pointer if it moved lately, or a slow wander
      const idle = !aim || t - aim.at > 4
      let tx = idle ? 105 + Math.sin(t * .7) * 62 : aim!.x - bx, ty = idle ? -186 + Math.sin(t * 1.1) * 24 : aim!.y - by
      ty = Math.min(ty, -62)
      const far = Math.hypot(tx, ty), k = Math.max(Math.abs(L1 - L2) + 12, Math.min(L1 + L2 - 4, far)) / (far || 1); tx *= k; ty *= k
      const ox = hx, ease = Math.min(1, dt * 6); hx += (tx - hx) * ease; hy += (ty - hy) * ease
      sway += ((ox - hx) * .05 - sway) * Math.min(1, dt * 5)
      // inverse kinematics: the elbow from the law of cosines, then the shoulder
      const r = Math.min(L1 + L2 - 1, Math.hypot(hx, hy)), bend = Math.acos(Math.max(-1, Math.min(1, (r * r - L1 * L1 - L2 * L2) / (2 * L1 * L2))))
      const a = Math.atan2(hy, hx) - Math.atan2(L2 * Math.sin(bend), L1 + L2 * Math.cos(bend))
      const ex = Math.cos(a) * L1, ey = Math.sin(a) * L1, gx = ex + Math.cos(a + bend) * L2, gy = ey + Math.sin(a + bend) * L2

      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, H)
      c.fillStyle = '#16264a'; c.fillRect(0, H - 14, w, 14)
      c.save(); c.translate(bx, by)
      const yx = gx + Math.sin(sway) * 54, yy = gy + 62
      c.save(); c.translate(Math.min(165, w - bx - 60), 20); c.scale(-1.15, 1.15); cat(c, { step: 0, moving: false, air: 0, t, look: Math.max(-2.4, Math.min(2.4, (165 - yx) / 40)) }); c.restore()
      path(p, 'M-46 20L-30-14H30L46 20Z', '#16264a')
      c.beginPath(); c.moveTo(0, 0); c.lineTo(ex, ey); line(p, '#e4628c', 30)
      c.beginPath(); c.moveTo(ex, ey); c.lineTo(gx, gy); line(p, '#fff', 22)
      dot(p, 0, 0, 21, '#8c2346'); dot(p, ex, ey, 17, '#16264a'); dot(p, 0, 0, 7, '#f9d45c'); dot(p, ex, ey, 6, '#f9d45c')
      c.beginPath(); c.moveTo(gx - 13, gy + 20); c.lineTo(gx - 11, gy + 6); c.lineTo(gx + 11, gy + 6); c.lineTo(gx + 13, gy + 20); line(p, '#16264a', 6); dot(p, gx, gy, 11, '#16264a')
      c.beginPath(); c.moveTo(gx, gy + 12); c.quadraticCurveTo(gx, gy + 34, yx, yy); line(p, '#1d8fe0', 2.5)
      dot(p, yx, yy, 15, '#1d8fe0'); for (const q of [-7, 0, 7]) { c.beginPath(); c.ellipse(yx, yy, 13, Math.abs(q) + 2, .6 + q * .1, 0, 3.1); line(p, '#8fc7f5', 1.6) }
      c.restore()
      if (t - said > .12 && read.current) { said = t; read.current.textContent = `Shoulder ${Math.round(-a * 57.3)}, elbow ${Math.round(bend * 57.3)} degrees.` }
    }
    const point = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); aim = { x: e.clientX - b.left, y: e.clientY - b.top, at: performance.now() / 1000 }; if (calm) draw(aim.at, 1) }
    const box = new ResizeObserver(size); box.observe(cv)
    cv.addEventListener('pointermove', point); cv.addEventListener('pointerdown', point)
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting }); io.observe(cv)
    const loop = (now: number) => { if (seen) draw(now / 1000, Math.min(.05, (now - last) / 1000)); last = now; raf = requestAnimationFrame(loop) }
    if (!calm) raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); box.disconnect(); io.disconnect(); cv.removeEventListener('pointermove', point); cv.removeEventListener('pointerdown', point) }
  }, [])
  return (
    <figure className="arm">
      <canvas ref={el} role="img" aria-label="A two-joint robot arm dangling a ball of yarn over a black cat" />
      <figcaption>Point at it and the arm reaches for you. <span ref={read} aria-hidden="true" /></figcaption>
    </figure>
  )
}
