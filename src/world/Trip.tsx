import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { cat, cloud, container, type C } from './props'
import { onTravel, ROADS, type Kind, type Spot } from './travel'

const NIGHT = '#0b0d1f'
const clamp = (v: number) => Math.max(0, Math.min(1, v))
/** How far through [a, b] we are, eased at both ends. */
const span = (t: number, a: number, b: number) => { const k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k) }
const rand = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v) }
const SPARKS = ['#ffd9a0', '#ff9d5c', '#f58fb4', '#fff6e4', '#9aa9ff']

function hole(c: C, x: number, y: number, r: number, t: number) {
  if (r < 1) return
  const ring = (front: boolean) => {
    c.save(); c.translate(x, y); c.rotate(-.2); c.scale(1, .26)
    for (let i = 0; i < 130; i++) {
      const d = r * (1.35 + rand(i) * 1.75), a = rand(i + 300) * 6.283 + t * 7 / Math.pow(d / r, 1.5)
      if ((Math.sin(a) > 0) !== front) continue
      c.strokeStyle = SPARKS[i % 5]; c.globalAlpha = .35 + rand(i + 9) * .6; c.lineWidth = r * (.05 + rand(i + 50) * .09)
      c.beginPath(); c.arc(0, 0, d, a, a + .35 + rand(i + 80) * .5); c.stroke()
    }
    c.restore()
  }
  const g = c.createRadialGradient(x, y, r, x, y, r * 3.4)
  g.addColorStop(0, 'rgb(255 176 110/.55)'); g.addColorStop(.35, 'rgb(150 90 200/.25)'); g.addColorStop(1, 'rgb(60 50 150/0)')
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 3.4, 0, 7); c.fill()
  c.lineCap = 'round'; ring(false)
  c.fillStyle = '#05060f'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill()
  c.strokeStyle = '#ffe9c9'; c.lineWidth = r * .07; c.beginPath(); c.arc(x, y, r * 1.06, 0, 7); c.stroke()
  ring(true)
}

/** Each scene draws itself at time t (seconds) and moves the page behind it. */
interface Scene { arrive: number; end: number; draw: (c: C, t: number, w: number, h: number, from: Spot, page: HTMLElement) => void }

const SCENES: Record<Kind, Scene> = {
  hole: {
    arrive: 3.15, end: 4,
    draw(c, t, w, h, from, page) {
      const x = w * .5, y = h * .36, big = Math.min(w, h) * .13
      const open = span(t, 0, .8), dive = span(t, 2.45, 3.1)
      if (t < this.arrive) {
        // the whole page follows the cat in
        const s = span(t, 1.55, 2.55)
        page.style.transformOrigin = `${x}px ${y + scrollY}px`
        page.style.transform = s ? `rotate(${s * s * 260}deg) scale(${Math.max(.0001, 1 - s)})` : ''
        page.style.borderRadius = s ? '2rem' : ''
        page.style.visibility = s >= 1 ? 'hidden' : ''
        // things coming loose
        c.lineCap = 'round'
        for (let i = 0; i < 46; i++) {
          const k = clamp((t - .35 - rand(i) * 1.7) / .9); if (!k || k >= 1) continue
          const a = rand(i + 5) * 6.283 + k * k * 3, d = (1 - k * k) * Math.max(w, h) * (.3 + rand(i + 8) * .4)
          c.strokeStyle = ['#8cbb45', '#f58fb4', '#ffc52e', '#fff', '#4a9fe8'][i % 5]; c.lineWidth = 3 + rand(i + 2) * 3; c.globalAlpha = Math.sin(k * 3.14)
          c.beginPath(); c.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d); c.lineTo(x + Math.cos(a - .1) * (d + 14 + k * 40), y + Math.sin(a - .1) * (d + 14 + k * 40)); c.stroke()
        }
        c.globalAlpha = 1
      }
      const r = big * open * (1 + Math.sin(t * 5) * .02) + dive * Math.hypot(w, h)
      const fade = t < this.arrive ? 1 : 1 - span(t, this.arrive, this.end)
      c.globalAlpha = fade
      if (dive < 1) hole(c, x, y, r, t); else { c.fillStyle = NIGHT; c.fillRect(0, 0, w, h) }
      if (t > 2.5) { // stars rushing past
        c.fillStyle = '#fff'
        for (let i = 0; i < 90; i++) { const a = rand(i) * 6.283, d = Math.pow((rand(i + 40) + (t - 2.5) * .8) % 1, 2) * Math.hypot(w, h) * .6; c.globalAlpha = fade * dive; c.beginPath(); c.arc(w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, .6 + d / 260, 0, 7); c.fill() }
      }
      c.globalAlpha = 1
      // the cat: floats up, swirls round, stretches, gone
      const k = clamp((t - .45) / 1.35)
      if (k < 1) {
        const pull = k * k, dx = from.x - x, dy = from.y - 34 * from.size - y
        const a = Math.atan2(dy, dx) + pull * 6.5, d = Math.hypot(dx, dy) * (1 - pull), s = from.size * (1 - pull * .85)
        c.save(); c.translate(x + Math.cos(a) * d, y + Math.sin(a) * d); c.rotate(pull * 9)
        c.scale(s * (1 + pull * .9), s * (1 - pull * .35)); c.translate(0, 34)
        cat(c, { step: k ? t * 22 : 0, moving: k > 0, air: 0, t: 1, look: 0 }); c.restore()
      }
    },
  },
  cloud: {
    arrive: 3.3, end: 4.1,
    draw(c, t, w, h, from, page) {
      const s = from.size * 1.25, floor = from.y
      const drop = span(t, 0, .85), clunk = span(t, .95, 1.12), lift = clamp((t - 1.55) / 1.5), up = lift * lift * (3 - 2 * lift)
      const sway = Math.sin(t * 5) * .05 * (t > 1.5 ? 1 : 1 - clunk)
      if (t < this.arrive) {
        page.style.transform = up ? `translateY(${up * h * .9}px)` : ''
        const land = 1 - span(t, 1.12, 1.4)
        if (t > 1.02 && land > 0) for (let i = 0; i < 10; i++) { c.globalAlpha = land * .8; c.fillStyle = '#fff'; c.beginPath(); c.arc(from.x + (i - 4.5) * 26 * s * (1.5 - land * .5), floor - 6, (8 + rand(i) * 10) * s * (1.4 - land * .4), 0, 7); c.fill() }
        c.globalAlpha = 1
      }
      if (up && t < this.arrive) for (let i = 0; i < 7; i++) { // other clouds going by
        c.save(); c.translate(rand(i + 2) * w, -160 + ((up * 1.5 - i * .17) * h * 1.3)); const k = .7 + rand(i + 6) * .9; c.scale(k, k); cloud(c, '#fff', '#c3ddf6'); c.restore()
      }
      // the camera follows the cloud up, so it only drifts to the middle of the screen
      const cy = -140 * s + drop * (floor - 230 * s + 140 * s) + clunk * 62 * s - up * (floor - h * .55)
      const boxY = cy + 168 * s
      const x = from.x + up * (w / 2 - from.x)
      if (t < 1.05) { c.save(); c.translate(from.x, floor); c.scale(from.size, from.size); cat(c, { step: 0, moving: false, air: 0, t: 1, look: 0 }); c.restore() }
      if (t < this.arrive) {
        c.save(); c.translate(x, cy); c.rotate(sway); c.strokeStyle = '#46557f'; c.lineWidth = 2.5 * s
        c.beginPath(); c.moveTo(-20 * s, 0); c.lineTo(-52 * s, 84 * s); c.moveTo(20 * s, 0); c.lineTo(52 * s, 84 * s); c.stroke()
        c.translate(0, boxY - cy); c.scale(s, s); container(c, clunk); c.restore()
        c.save(); c.translate(x, cy); c.scale(s * 1.25, s * 1.25 * (1 + Math.sin(t * 6) * .02)); cloud(c, '#fff', '#d6e6fa'); c.restore()
      }
      // up through the cloud layer, and out of the top of it
      const rise = span(t, 2.1, 3.25), clear = span(t, this.arrive, this.end)
      if (rise > 0) {
        // a bank of cloud comes down over the screen, then carries on past
        const n = 9, gap = w / (n - 1), puff = Math.max(gap * .72, 70)
        const low = -puff * 2 + rise * (h + puff * 3.4), high = clear * (h + puff * 4) - puff * 2.2
        c.fillStyle = '#fff'; c.beginPath(); c.rect(0, high, w, Math.max(0, low - high))
        for (let i = 0; i < n; i++) for (const [edge, k] of [[low, 0], [high, 20]]) {
          const px = i * gap, r = puff * (.8 + rand(i + k) * .5); c.moveTo(px + r, edge); c.arc(px, edge, r, 0, 7)
        }
        c.fill()
      }
    },
  },
}

function Trip({ page }: { page: React.RefObject<HTMLDivElement | null> }) {
  const el = useRef<HTMLCanvasElement>(null)
  const go = useNavigate()

  useEffect(() => {
    let raf = 0
    const root = document.documentElement
    const tidy = () => { const p = page.current; if (p) p.style.cssText = ''; root.classList.remove('leaving', 'leaving-hole') }
    const stop = () => { cancelAnimationFrame(raf); raf = 0; tidy(); if (el.current) el.current.style.display = 'none' }
    onTravel((kind, from) => {
      if (raf) return
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { go(ROADS[kind]); return }
      const cv = el.current!, c = cv.getContext('2d')!, d = Math.min(devicePixelRatio || 1, 1.5), w = root.clientWidth, h = innerHeight
      const scene = SCENES[kind], spot = from ?? { x: w / 2, y: h * .82, size: 1 }
      cv.style.display = 'block'; cv.width = w * d; cv.height = h * d
      root.classList.add('leaving'); if (kind === 'hole') root.classList.add('leaving-hole')
      let t = 0, last = performance.now(), there = false
      const frame = (now: number) => {
        t += Math.min(.05, (now - last) / 1000); last = now
        if (t >= scene.arrive && !there) { there = true; tidy(); go(ROADS[kind]) }
        if (t >= scene.end) { stop(); return }
        c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h)
        scene.draw(c, t, w, h, spot, page.current!)
        raf = requestAnimationFrame(frame)
      }
      raf = requestAnimationFrame(frame)
    })
    addEventListener('popstate', stop) // the back button calls it off
    return () => { onTravel(null); removeEventListener('popstate', stop); stop() }
  }, [go, page])

  return <canvas className="trip" ref={el} aria-hidden="true" />
}

export default Trip
