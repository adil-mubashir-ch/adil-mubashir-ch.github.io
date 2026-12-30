import { cat, dot, fill, line, path, PROPS, type Pen } from './props'
import { ART } from '../data/art'
import { STOPS, WORLD, stopX } from './stops'

const H = 900            // the world is always 900 units tall
const BASE = 716         // where the ground sits
const M = 6              // the paint mask is this many times smaller than the world
const BG_W = 7850 * .9   // width of the panorama in world units
const HOME = 520         // where the cat starts
const REACH = 250        // how close the cat has to be to a stop

const STROLL = 250       // how fast it goes on the guided walk

// tour: the cat is walking to the end by itself. ahead: there is still a stop in front of it.
export interface View { at: number; moved: boolean; painted: boolean[]; tour: boolean; ahead: boolean }

// Kept outside the class so your painting is still there when you come back from another page.
const saved: { x: number; painted: boolean[]; bg?: HTMLCanvasElement; ground?: HTMLCanvasElement; moved: boolean } = {
  x: HOME, painted: STOPS.map(() => false), moved: false,
}

const GRASS = ['#6fa53a', '#8cbb45', '#e8cf8d', '#6b9a3f', '#4f9a72', '#3f7f95', '#33357f']
const DEEP = ['#4d7f2a', '#6a9a30', '#d4b36a', '#4c7a2e', '#35755a', '#2a5570', '#222458']
const END = STOPS.length - 1
const FLOWERS = [['#fff', '#d9a6dd'], ['#f58fb4', '#c98be0'], ['#ffc52e', '#ffb300'], ['#e4628c', '#6d5ae0'], ['#c9f0d8', '#fff'], ['#bfe6ff', '#f7d9ff'], ['#e6d2ff', '#b9c8ff']]

export const groundY = (x: number) => BASE + Math.sin(x / 420) * 16 + Math.sin(x / 173 + 2) * 7

// Seconds to read a card at an easy pace, looking around included.
const readTime = (i: number) => 1.5 + `${STOPS[i].title} ${STOPS[i].text}`.split(' ').length / 4

function rand(seed: number) { const v = Math.sin(seed * 127.1) * 43758.5453; return v - Math.floor(v) }
function mix(a: string, b: string, t: number) {
  const n = (s: string, i: number) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16)
  return `rgb(${[0, 1, 2].map((i) => Math.round(n(a, i) + (n(b, i) - n(a, i)) * t)).join()})`
}
function canvas(w: number, h: number) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c }
function image(src: string) { const i = new Image(); i.src = src; return i }

export class World {
  private el: HTMLCanvasElement
  private c: CanvasRenderingContext2D
  private layer = canvas(1, 1)
  private brush: HTMLCanvasElement
  private paint = image('/walk/paint.webp')
  private sketch = image('/walk/sketch.webp')
  private pics = ['lake-house', 'forest-light', 'tulip-field', 'frieren', 'cat-sunflowers']
    .filter((f) => ART.some((a) => a.file === f)).map((f) => image(`/art/${f}-s.webp`))
  private bgMask = saved.bg ??= canvas(Math.ceil(BG_W / M), H / M)
  private groundMask = saved.ground ??= canvas(Math.ceil(WORLD / M), H / M)
  private raf = 0
  private last = 0
  private t = 0
  private s = 1
  private vw = 1600
  private cam = 0
  private vx = 0
  private y = 0
  private vy = 0
  private dir = 1
  private step = 0
  private target: number | null = null
  private tour: { i: number; wait: number } | null = null
  private waves: { x: number; r: number }[] = []
  private lastStamp = -999
  private presses = STOPS.map(() => 0)
  private kicks = STOPS.map(() => 0)
  private at = -2
  private visible = true
  private watcher: IntersectionObserver
  private calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  private onView: (v: View) => void
  private onFrame: (walked: number, night: boolean) => void
  /** While this says yes, the guided walk waits at the stop it is on. */
  busy = () => false
  /** Off on a trip: don't draw it here too. */
  away = false
  keys = { left: false, right: false }

  constructor(el: HTMLCanvasElement, onView: (v: View) => void, onFrame: (walked: number, night: boolean) => void) {
    this.el = el; this.c = el.getContext('2d')!; this.onView = onView; this.onFrame = onFrame
    this.brush = this.makeBrush()
    this.resize()
    this.cam = this.wantCam()
    if (!saved.moved) for (let i = 0; i < 9; i++) this.stamp(saved.x + (rand(i) - .5) * 130, 560 + rand(i + 40) * 170, 150)
    this.watcher = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; if (this.visible) this.start() })
    this.watcher.observe(el)
    this.start()
  }

  destroy() { cancelAnimationFrame(this.raf); this.raf = 0; this.visible = false; this.watcher.disconnect() }

  private start() { if (this.raf) return; this.last = performance.now(); this.raf = requestAnimationFrame(this.frame) }

  resize() {
    const r = this.el.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5)
    this.el.width = this.layer.width = Math.max(1, Math.round(r.width * d))
    this.el.height = this.layer.height = Math.max(1, Math.round(r.height * d))
    this.s = this.el.height / H
    this.vw = this.el.width / this.s
  }

  /** Screen x (CSS pixels, from the left edge of the canvas) to a place in the world. */
  toWorld(px: number) { return this.cam + px / this.el.clientWidth * this.vw }
  walkTo(x: number) { this.tour = null; this.target = Math.max(60, Math.min(WORLD - 60, x)) }
  goTo(i: number) { this.walkTo(this.spot(i)) }
  private spot(i: number) { return stopX(i) - (this.vw < 700 ? 110 : 190) }
  /** Which stop the guided walk would head for from here, or -1 at the end. */
  private next() { return STOPS.findIndex((_, i) => this.spot(i) > saved.x + 20) }
  /** Walk to the end slowly, stopping at each place long enough to read its card. */
  stroll() {
    const i = this.next(); if (i < 0) return
    this.goTo(i)
    if (!this.calm) this.tour = { i, wait: readTime(i) } // with reduced motion it goes one stop per press
  }
  pause() { this.tour = null; this.target = null }
  /** Turn up close to a stop and walk the last bit. */
  arrive(i: number) {
    const x = this.spot(i)
    if (Math.abs(saved.x - x) > 900) { saved.x = x - 420; this.cam = this.wantCam(); this.lastStamp = -999 }
    this.goTo(i)
  }
  /** The cat's feet, in screen pixels. */
  catSpot() {
    const r = this.el.getBoundingClientRect(), k = r.height / H
    return { x: r.left + (saved.x - this.cam) * k, y: r.top + (groundY(saved.x) - this.y) * k, size: 1.15 * k, t: this.t }
  }
  /** Straight back to the start, with the painting kept. */
  restart() {
    this.pause(); saved.x = HOME; this.vx = this.vy = this.y = 0; this.dir = 1
    this.cam = this.wantCam(); this.lastStamp = -999
  }
  goHome() { this.walkTo(HOME) }
  jump() { if (this.y === 0) this.vy = 780 }
  press(i: number) {
    if (this.tour) this.tour.wait = Math.max(this.tour.wait, 5)
    this.presses[i]++; this.kicks[i] = 1; return this.presses[i]
  }
  /** What is under the pointer: the cat, a prop, or nothing. */
  hit(px: number, py: number) {
    const x = this.toWorld(px), y = py / this.el.clientHeight * H
    if (Math.abs(x - saved.x) < 55 && Math.abs(y - (groundY(saved.x) - this.y - 40)) < 60) return 'cat'
    const i = STOPS.findIndex((_, n) => Math.abs(x - stopX(n)) < 130)
    return i >= 0 && y > groundY(x) - 330 && y < groundY(x) + 20 ? i : null
  }
  blank() {
    for (const m of [this.bgMask, this.groundMask]) m.getContext('2d')!.clearRect(0, 0, m.width, m.height)
    saved.painted = STOPS.map(() => false); saved.x = HOME; saved.moved = false
    this.pause(); this.waves = []; this.at = -2; this.cam = this.wantCam(); this.lastStamp = -999
  }

  private wantCam(x = saved.x) { return Math.max(0, Math.min(WORLD - this.vw, x - this.vw * (this.vw < 700 ? .34 : .36))) }
  private ratio() { return (Math.max(BG_W, this.vw) - this.vw) / (WORLD - this.vw) }

  private makeBrush() {
    // a wet, uneven blot rather than a neat circle
    const b = canvas(128, 128), c = b.getContext('2d')!
    for (let i = 0; i < 90; i++) {
      const a = rand(i) * 6.3, d = Math.sqrt(rand(i + 200)) * 46, r = 5 + rand(i + 400) * 14
      c.globalAlpha = .35; c.beginPath(); c.arc(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, r, 0, 7); c.fill()
    }
    return b
  }
  private stamp(x: number, y: number, r: number) {
    const bgx = x - this.cam + this.cam * this.ratio()
    for (const [m, mx] of [[this.bgMask, bgx], [this.groundMask, x]] as const) {
      const c = m.getContext('2d')!
      c.save(); c.translate(mx / M, y / M); c.rotate(Math.random() * 6.3); c.globalAlpha = .7
      c.drawImage(this.brush, -r / M, -r / M, 2 * r / M, 2 * r / M); c.restore()
    }
  }

  private frame = (now: number) => {
    this.raf = 0
    const dt = Math.min(.04, (now - this.last) / 1000); this.last = now; this.t += dt
    this.update(dt); this.draw()
    if (this.visible) this.raf = requestAnimationFrame(this.frame)
  }

  private update(dt: number) {
    let want = (this.keys.right ? 1 : 0) - (this.keys.left ? 1 : 0), top = 480
    if (want) this.pause()
    if (this.target !== null) {
      const d = this.target - saved.x
      if (this.calm && Math.abs(d) > 400) { saved.x = this.target; this.cam = this.wantCam() }
      if (Math.abs(d) < 8) this.target = null
      else { want = Math.sign(d); top = Math.min(this.tour ? STROLL : 980, Math.max(130, Math.abs(d) * 2.4)) }
    } else if (this.tour) {
      if (this.tour.wait > 0) this.tour.wait -= dt
      else if (!this.busy()) this.stroll()
      if (this.next() < 0) this.tour = null
    }
    this.vx += (want * top - this.vx) * Math.min(1, dt * 9)
    if (Math.abs(this.vx) < 6) this.vx = 0
    if (this.vx) { saved.moved = true; if (want) this.dir = want }
    saved.x = Math.max(60, Math.min(WORLD - 60, saved.x + this.vx * dt))
    this.step += Math.abs(this.vx) * dt / 26
    if (this.vy || this.y) { this.y += this.vy * dt; this.vy -= 2300 * dt; if (this.y <= 0) { this.y = 0; this.vy = 0 } }
    this.cam += (this.wantCam() - this.cam) * Math.min(1, dt * 5)

    if (Math.abs(saved.x - this.lastStamp) > 26) {
      this.lastStamp = saved.x
      for (let i = 0; i < 3; i++) this.stamp(saved.x + (Math.random() - .5) * 170, 180 + i * 260 + (Math.random() - .5) * 130, 150 + Math.random() * 70)
    }
    for (const w of this.waves) {
      w.r += dt * (this.calm ? 5000 : 1050)
      for (let i = 0; i < 12; i++) { const a = Math.random() * 6.3; this.stamp(w.x + Math.cos(a) * w.r, 560 + Math.sin(a) * w.r, 190) }
    }
    this.waves = this.waves.filter((w) => w.r < 950)
    this.kicks = this.kicks.map((k) => Math.max(0, k - dt * 1.5))

    const near = STOPS.findIndex((_, i) => Math.abs(saved.x - stopX(i)) < REACH)
    // running past on the way somewhere else shouldn't flash every card
    const at = near >= 0 && (Math.abs(this.vx) < 560 || near === this.at) ? near : -1
    if (near >= 0 && !saved.painted[near]) {
      saved.painted = saved.painted.map((v, i) => v || i === near)
      this.waves.push({ x: stopX(near), r: 0 }); this.at = -2
    }
    const tour = !!this.tour, ahead = this.next() >= 0, told = `${saved.moved}${tour}${ahead}`
    if (at !== this.at || told !== this.told) {
      this.at = at; this.told = told
      this.onView({ at, moved: saved.moved, painted: saved.painted, tour, ahead })
    }
    this.onFrame((this.cam - this.wantCam(HOME)) * this.el.clientHeight / H, saved.painted[END] && !this.waves.length && saved.x > stopX(END) - 600)
  }
  private told = ''

  private draw() {
    const { c, s } = this, W = this.el.width, Hp = this.el.height
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, Hp)
    const off = this.cam * this.ratio(), over = Math.max(1, this.vw / BG_W)
    const back = (g: CanvasRenderingContext2D, im: HTMLImageElement) => {
      if (!im.naturalWidth) return
      const k = im.naturalHeight / H
      g.drawImage(im, off * k / over, 0, this.vw * k / over, im.naturalHeight, 0, 0, W, Hp)
    }
    const l = this.layer.getContext('2d')!
    const wash = (paint: () => void, mask: HTMLCanvasElement, x: number) => {
      l.setTransform(1, 0, 0, 1, 0, 0); l.globalCompositeOperation = 'source-over'; l.clearRect(0, 0, W, Hp)
      paint()
      l.setTransform(1, 0, 0, 1, 0, 0); l.globalCompositeOperation = 'destination-in'
      l.drawImage(mask, x / M, 0, this.vw / M, H / M, 0, 0, W, Hp)
      c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(this.layer, 0, 0)
    }

    back(c, this.sketch)
    wash(() => back(l, this.paint), this.bgMask, off)
    if (saved.painted.every(Boolean)) this.stars()
    const scene = (g: CanvasRenderingContext2D, ink: boolean) => { g.setTransform(s, 0, 0, s, -this.cam * s, 0); this.land({ c: g, ink }) }
    scene(c, true)
    wash(() => scene(l, false), this.groundMask, this.cam)

    c.setTransform(s, 0, 0, s, -this.cam * s, 0)
    if (this.away) return
    const gy = groundY(saved.x)
    c.fillStyle = 'rgb(20 24 43/.22)'; c.beginPath(); c.ellipse(saved.x, gy + 3, 34 - this.y / 14, 6, 0, 0, 7); c.fill()
    c.translate(saved.x, gy - this.y); c.scale(this.dir * 1.15, 1.15)
    cat(c, { step: this.step, moving: Math.abs(this.vx) > 20, air: this.y, t: this.t, look: 0 })
  }

  private stars() {
    if (this.calm) return
    const { c, s } = this
    c.setTransform(s, 0, 0, s, 0, 0); c.lineCap = 'round'
    for (let i = 0; i < 5; i++) {
      const life = (this.t * .34 + i * .21) % 1
      if (life > .45) continue
      const n = Math.floor(this.t * .34 + i * .21) * 7 + i, a = life / .45
      const x = rand(n) * this.vw + 300 - a * 420, y = rand(n + 9) * 260 + a * 190
      const g = c.createLinearGradient(x, y, x + 150, y - 68)
      g.addColorStop(0, `rgb(255 255 255/${Math.sin(a * Math.PI)})`); g.addColorStop(1, 'rgb(255 255 255/0)')
      c.strokeStyle = g; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 150, y - 68); c.stroke()
    }
  }

  private land(p: Pen) {
    const { c } = p, a = this.cam - 40, b = this.cam + this.vw + 40
    const hill = (dy: number, colors: string[], wob: number) => {
      c.beginPath(); c.moveTo(a, H + 10)
      for (let x = a; x <= b + 20; x += 20) c.lineTo(x, groundY(x) + dy + Math.sin(x / 90 + wob) * (dy ? 7 : 0))
      c.lineTo(b + 20, H + 10); c.closePath()
      if (p.ink) { fill(p, '#fff', 2.5); return }
      const g = c.createLinearGradient(stopX(0), 0, stopX(END), 0)
      colors.forEach((col, i) => { g.addColorStop(Math.max(0, i / END - .04), col); g.addColorStop(Math.min(1, i / END + .04), col) })
      c.fillStyle = g; c.fill()
    }
    hill(0, GRASS, 0)
    this.plants(p, a, b, 0)
    STOPS.forEach((_, i) => {
      const x = stopX(i); if (x < a - 260 || x > b + 260) return
      c.save(); c.translate(x, groundY(x) + 5)
      if (!p.ink) { c.fillStyle = 'rgb(20 24 43/.2)'; c.beginPath(); c.ellipse(0, 2, 130, 10, 0, 0, 7); c.fill() }
      PROPS[i](p, { t: this.t, n: this.presses[i], k: this.kicks[i] }, this.pics)
      c.restore()
    })
    hill(78, DEEP, 1)
    this.plants(p, a, b, 1)
  }

  private plants(p: Pen, a: number, b: number, row: number) {
    const { c } = p, gap = row ? 58 : 44
    for (let i = Math.floor((a - 60) / gap); i * gap < b + 60; i++) {
      const r = rand(i + row * 999), x = i * gap + r * 30
      if (!row && STOPS.some((_, n) => Math.abs(x - stopX(n)) < 150)) continue
      const zone = Math.max(0, Math.min(END, Math.round((x - stopX(0)) / 1500 + (rand(i + 5) - .5) * .25)))
      const y = groundY(x) + (row ? 84 + r * 30 : 6 + r * 34), h = (row ? 40 : 20) + rand(i + 77) * (row ? 34 : 20)
      const sway = this.calm ? 0 : Math.sin(this.t * 1.5 + x / 80) * h * .07
      const near = Math.max(0, 1 - Math.abs(x - saved.x) / 60) * Math.sign(x - saved.x) * 12
      const tx = x + sway + near, cols = FLOWERS[zone]
      if (rand(i + 31) < .42) {
        for (const d of [-1, 0, 1]) { c.beginPath(); c.moveTo(x + d * 4, y); c.quadraticCurveTo(x + d * 6, y - h * .5, tx + d * 13, y - h * (d ? .7 : 1)); line(p, mix(GRASS[zone], DEEP[zone], row ? .4 : 1), row ? 5 : 3.5) }
        continue
      }
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x, y - h * .5, tx, y - h); line(p, DEEP[zone], row ? 5 : 3)
      c.save(); c.translate(tx, y - h); const z = row ? 1.5 : .85; c.scale(z, z)
      const col = cols[r > .5 ? 0 : 1]
      if (zone === 2) { for (let k = 0; k < 8; k++) { c.save(); c.rotate(k * .785 + r); c.beginPath(); c.ellipse(9, 0, 7, 3.6, 0, 0, 7); fill(p, col, 1.4); c.restore() } dot(p, 0, 0, 5.5, '#5b3a1c') }
      else if (zone === 1 || zone === 3) path(p, 'M-9-14Q-11 2 0 3 11 2 9-14L4-7 0-16-4-7Z', col)
      else { for (let k = 0; k < 5; k++) dot(p, Math.cos(k * 1.257 + r) * 5.5, Math.sin(k * 1.257 + r) * 5.5, 4, col); dot(p, 0, 0, 3, '#ffd94a') }
      c.restore()
    }
  }
}
