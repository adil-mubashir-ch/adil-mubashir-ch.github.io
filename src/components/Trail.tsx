import { useEffect, useRef } from 'react'
import { astronaut, cat, cloud, dog, dot, floppy, line, path, type C, type Pen } from '../world/props'
import { chip } from '../world/lab'
import { stage } from '../world/travel'

// Someone small walks along the bottom of the screen as you scroll, and paints a line behind them.
// Scroll back up and they turn round and roll it up again.
type Who = 'astronaut' | 'cloud' | 'cat' | 'dog' | 'flop' | 'brush' | 'pencil' | 'chip'
const PAGES: Record<string, { who: Who; colors: string[] }> = {
  work: { who: 'cat', colors: ['#4a9fe8', '#8fc7f5', '#d9a6dd', '#f5c22f'] },
  videos: { who: 'dog', colors: ['#7fae3c', '#a9c94f', '#f9d45c', '#e4628c'] },
  games: { who: 'flop', colors: ['#17b0a0', '#ffb25a', '#ff8a3c', '#fff6e4'] },
  art: { who: 'brush', colors: ['#14ade8', '#55a866', '#ffcf33', '#e4628c'] },
  'from-scratch': { who: 'astronaut', colors: ['#ffd9a0', '#f58fb4', '#9aa9ff', '#fff'] },
  architect: { who: 'cloud', colors: ['#d9ecfc', '#b3d6f5'] },
  robots: { who: 'dog', colors: ['#f5b92e', '#e4628c', '#f9d45c', '#4a9fe8'] },
  edge: { who: 'chip', colors: ['#2c8a63', '#5fc792', '#f5c22f', '#4a9fe8'] },
  writing: { who: 'pencil', colors: ['#6f82dc', '#6f82dc'] },
}
const TALL = 88
const ground = (x: number) => TALL - 13 + Math.sin(x / 95) * 3
const rand = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v) }

function stroke(c: C, to: number, colors: string[], w: number, thick: number) {
  const g = c.createLinearGradient(0, 0, w, 0)
  colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col))
  c.strokeStyle = g; c.lineCap = 'round'
  // a few bristles that don't quite agree, rather than one clean line
  for (let b = -2; b <= 2; b++) {
    c.globalAlpha = b ? .45 : .9; c.lineWidth = thick * (.35 + rand(b + 9) * .3); c.beginPath()
    for (let x = -10; x <= to - Math.abs(b) * 5; x += 6) c.lineTo(x, ground(x) + b * thick * .24 + Math.sin(x / 31 + b * 2) * thick * .1)
    c.stroke()
  }
  c.globalAlpha = 1
}

function sprouts(p: Pen, to: number, colors: string[], who: Who) {
  const { c } = p
  for (let i = 0; i * 46 < to; i++) {
    const x = 14 + i * 46 + rand(i) * 26, grown = Math.min(1, Math.max(0, (to - x - 14) / 70))
    if (!grown) continue
    const h = 9 + rand(i + 50) * 9, col = colors[1 + Math.floor(rand(i + 90) * (colors.length - 1))]
    c.save(); c.translate(x, ground(x)); c.scale(grown, grown)
    if (who === 'flop' || who === 'chip') for (let k = 0; k < 1 + rand(i + 20) * 3; k++) { c.fillStyle = colors[(i + k) % 4]; c.fillRect(-3 + (k % 2) * 3, -8 - k * 6, 5, 5) }
    else {
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(0, -h / 2, (rand(i + 7) - .5) * 6, -h); line(p, '#5c8a2c', 2)
      c.translate((rand(i + 7) - .5) * 6, -h); c.scale(.55, .55)
      if (who === 'dog') path(p, 'M-9-14Q-11 2 0 3 11 2 9-14L4-7 0-16-4-7Z', col)
      else { for (let k = 0; k < 5; k++) dot(p, Math.cos(k * 1.257) * 5.5, Math.sin(k * 1.257) * 5.5, 4.4, col); dot(p, 0, 0, 3.2, '#fff') }
    }
    c.restore()
  }
}

// joined-up scribble with gaps between the words
const pen = (u: number) => {
  const word = Math.max(0, Math.sin(u / 34 + Math.sin(u / 90)) + .75) / 1.75
  return [u + Math.sin(u / 4.2) * 6.5 * word, ground(u) - 4 - Math.cos(u / 4.2) * 7 * word * (.55 + rand(Math.floor(u / 26)) * .45)] as const
}

function draw(c: C, w: number, x: number, dir: number, step: number, moving: boolean, page: string) {
  const { who, colors } = PAGES[page], p: Pen = { c, ink: false }
  c.clearRect(0, 0, w, TALL); stage.trail = x
  if (who === 'pencil') {
    c.strokeStyle = colors[0]; c.lineWidth = 1.8; c.lineJoin = 'round'; c.beginPath()
    for (let u = -10; u <= x; u += 1.4) c.lineTo(...pen(u))
    c.stroke()
    c.translate(...pen(x)); c.rotate(.55)
    path(p, 'M0 0L-4-11H4Z', '#f3d9b1'); path(p, 'M0 0L-1.5-4H1.5Z', '#16264a')
    path(p, 'M-4-11H4V-44H-4Z', '#f5c22f'); path(p, 'M-1.3-11H1.3V-44H-1.3Z', '#ffdf73')
    path(p, 'M-4-44H4V-48H-4Z', '#c3cad8'); path(p, 'M-4-48H4V-53Q0-56-4-53Z', '#e4628c')
    return
  }
  if (who === 'astronaut') {
    // a line of stars, joined up like a constellation
    const at = (i: number) => [12 + i * 54 + rand(i) * 22, 30 + rand(i + 70) * 40] as const
    c.strokeStyle = 'rgb(154 169 255/.45)'; c.lineWidth = 1.2; c.beginPath()
    for (let i = 0; at(i)[0] < x - 30; i++) c.lineTo(...at(i))
    c.stroke()
    for (let i = 0; at(i)[0] < x - 30; i++) {
      const [sx, sy] = at(i), r = (3 + rand(i + 4) * 4) * Math.min(1, (x - 30 - sx) / 60)
      c.fillStyle = colors[i % 4]; c.beginPath()
      for (let k = 0; k < 8; k++) { const q = k & 1 ? r * .35 : r; c.lineTo(sx + Math.cos(k * .785) * q, sy + Math.sin(k * .785) * q) }
      c.fill()
    }
    c.translate(x, 46 + Math.sin(step * .35) * 6); c.scale(dir * .72, .72); c.rotate(-.12 + Math.sin(step * .25) * .14); astronaut(c, step * .4 + 1)
    return
  }
  if (who === 'cloud') {
    for (let i = 0; i * 64 < x - 50; i++) {
      const px = 10 + i * 64 + rand(i) * 24, k = Math.min(1, (x - 40 - px) / 90) * (.16 + rand(i + 3) * .14)
      if (k > 0) { c.save(); c.translate(px, TALL - 14 - rand(i + 6) * 20); c.scale(k, k); cloud(c, colors[0], colors[1]); c.restore() }
    }
    c.translate(x, TALL - 24 + Math.sin(step * .3) * 3); c.save(); c.translate(-2 * dir, -8); c.scale(dir * .52, .52); cat(c, { step: 0, moving: false, air: 0, t: 1 + step * .1, look: 0 }); c.restore()
    c.scale(.5, .5); cloud(c, '#cfe6fb', '#93c4ee')
    return
  }
  stroke(c, x, colors, w, who === 'brush' ? 13 : 5)
  if (who === 'brush') {
    c.translate(x, ground(x) + 2); c.rotate(.5 + Math.sin(step * .6) * .12)
    const wet = colors[Math.min(3, Math.round(x / w * 3))]
    path(p, 'M0 0Q-9-9-5-20H5Q9-9 0 0Z', wet); path(p, 'M-5-19H5V-29H-5Z', '#c3cad8')
    path(p, 'M-5-29H5Q5-46 2-66H-2Q-5-46-5-29Z', '#8c2346')
    return
  }
  sprouts(p, x, colors, who)
  c.translate(x, ground(x)); c.scale(dir, 1)
  if (who === 'cat') { c.scale(.6, .6); cat(c, { step, moving, air: 0, t: 1, look: 0 }) }
  if (who === 'chip') { c.scale(dir * .6, .6); c.scale(dir, 1); chip(c, step, moving) }
  if (who === 'dog') { c.scale(.33, .33); dog(p, { t: step / 5, n: 0, k: 0 }, []) }
  if (who === 'flop') { c.rotate(moving ? Math.sin(step) * .09 : 0); c.scale(dir * .27, .27); floppy(p, { t: 1, n: 0, k: 0 }) }
}

function Trail({ page }: { page: string }) {
  const el = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = el.current!.getContext('2d')!
    let w = 0, d = 1, x = 0, dir = 1, step = 0, raf = 0, last = 0
    const key = page in PAGES ? page : 'writing'
    const want = () => {
      const far = document.documentElement.scrollHeight - innerHeight
      return 40 + (far > 0 ? Math.max(0, Math.min(1, scrollY / far)) : 0) * (w - 90)
    }
    const paint = (moving: boolean) => { c.setTransform(d, 0, 0, d, 0, 0); draw(c, w, x, dir, step, moving, key) }
    const frame = (now: number) => {
      const dt = Math.min(.04, (now - last) / 1000), gap = want() - x; last = now
      if (Math.abs(gap) < .4) { raf = 0; paint(false); return } // nothing runs until the next scroll
      const move = gap * Math.min(1, dt * 7)
      x += move; step += Math.abs(move) / 9
      if (Math.abs(gap) > 3) dir = Math.sign(gap)
      paint(Math.abs(gap) > 3)
      raf = requestAnimationFrame(frame)
    }
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }
    const size = () => {
      d = Math.min(devicePixelRatio || 1, 2); w = el.current!.clientWidth
      el.current!.width = w * d; el.current!.height = TALL * d
      x = want(); paint(false)
    }
    size()
    addEventListener('scroll', wake, { passive: true }); addEventListener('resize', size)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', wake); removeEventListener('resize', size) }
  }, [page])

  return <canvas className="trail" ref={el} aria-hidden="true" />
}

export default Trail
