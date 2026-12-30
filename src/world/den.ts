// Where the cat lives. Draws whatever its mind says it's doing. Everyone sees the same thing, because
// where it is depends only on what it's doing and when that began.
import { ART } from '../data/art'
import { groundY } from './engine'
import { clamp, glow, rand } from './ease'
import { box, cat, dot, fill, line, path, PROPS, type C, type Pen } from './props'
import { clock, type Gift, type MoveId, type Now, type Place } from './mind'

const H = 900, W = 3050, SPEED = 230
const AT: Record<Place, number> = { bowl: 330, basket: 640, easel: 1080, pi: 1500, dog: 1900, sign: 2350, mail: 2790 }
const STAND: Record<Place, number> = { bowl: -62, basket: 0, easel: -150, pi: -20, dog: 0, sign: -190, mail: -140 }
const image = (src: string) => { const i = new Image(); i.src = src; return i }
/** The hour in Lahore, with minutes as a fraction. */
export const hourNow = () => ((Date.now() + clock.off) / 3_600_000 + 5) % 24

const p = (c: C): Pen => ({ c, ink: false })

function bowl(c: C, full: boolean) {
  path(p(c), 'M-44 0L-34-26H34L44 0Z', '#e4628c'); c.beginPath(); c.ellipse(0, -26, 34, 8, 0, 0, 7); fill(p(c), '#8c2346')
  if (full) for (let i = 0; i < 9; i++) dot(p(c), -20 + i * 5, -28 - rand(i) * 7, 5, i % 2 ? '#a9713c' : '#c08850')
}
function basketBack(c: C) { c.beginPath(); c.ellipse(0, -22, 92, 26, 0, 0, 7); fill(p(c), '#7c4c28'); c.beginPath(); c.ellipse(0, -20, 80, 19, 0, 0, 7); fill(p(c), '#8fc7f5') }
function basketFront(c: C) {
  path(p(c), 'M-92-22Q-88 6-60 8H60Q88 6 92-22 60 2 0 2-60 2-92-22Z', '#a9713c')
  for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * 17 - 5, 0 - Math.abs(i) * 2.2); c.lineTo(i * 17 + 5, 6); line(p(c), '#7c4c28', 3) }
}
export function present(c: C, what: Gift) {
  const q = p(c)
  if (what === 'fish') { path(q, 'M-24-12Q-2-32 20-12L36-24V0L20-12Q-2 8-24-12Z', '#6db7e8'); dot(q, -12, -14, 2.6, '#16264a') }
  if (what === 'yarn') { dot(q, 0, -17, 17, '#e4628c'); for (const r of [-.7, 0, .7]) { c.save(); c.translate(0, -17); c.rotate(r); c.beginPath(); c.ellipse(0, 0, 16, 6, 0, 0, 7); c.strokeStyle = '#b53a66'; c.lineWidth = 2; c.stroke(); c.restore() } }
  if (what === 'box') { box(q, -42, -52, 84, 52, 3, '#c9975f'); path(q, 'M-42-52L-58-66H-14L-6-52Z', '#dcb07a'); path(q, 'M42-52L58-66H14L6-52Z', '#dcb07a') }
  if (what === 'flower') { c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -34); line(q, '#5c8a2c', 4); for (let k = 0; k < 5; k++) dot(q, Math.cos(k * 1.257) * 8, -38 + Math.sin(k * 1.257) * 8, 6.5, '#d9a6dd'); dot(q, 0, -38, 5, '#ffd94a') }
}
function curled(c: C, t: number) {
  const k = '#14182b', q = p(c), up = Math.sin(t * 1.5) * 1.6
  c.beginPath(); c.ellipse(0, -24 - up / 2, 44, 23 + up, 0, 0, 7); fill(q, k)
  path(q, 'M-50-26L-47-48-34-36Z', k); path(q, 'M-20-34L-20-54-32-40Z', k)
  c.beginPath(); c.ellipse(-34, -24, 20, 16, 0, 0, 7); fill(q, k)
  c.strokeStyle = '#ffd94a'; c.lineWidth = 2.2
  for (const x of [-42, -27]) { c.beginPath(); c.arc(x, -25, 4.5, .3, 2.8); c.stroke() }
  c.beginPath(); c.moveTo(40, -14); c.quadraticCurveTo(10, 4, -30, -6); line(q, k, 9)
}

export class Den {
  private c: C
  private raf = 0
  private last = performance.now()
  private t = 0
  private cam = NaN
  private look = 0        // how far a visitor has dragged the view
  private idle = 0
  private s = 1
  private vw = 1600
  private shown = true
  private watcher: IntersectionObserver
  private back = image('/walk/paint.webp')
  private pics = ['cat-sunflowers', 'lake-house'].filter((f) => ART.some((a) => a.file === f)).map((f) => image(`/art/${f}-s.webp`))
  private hearts: { x: number; y: number; t: number }[] = []
  private drops: { what: Gift; t: number }[] = []
  private purr = 0
  private calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  private el: HTMLCanvasElement
  life: Now | null = null

  constructor(el: HTMLCanvasElement) {
    this.el = el; this.c = el.getContext('2d')!; this.resize()
    this.watcher = new IntersectionObserver(([e]) => { this.shown = e.isIntersecting; if (this.shown) this.start() })
    this.watcher.observe(el); this.start()
  }
  destroy() { cancelAnimationFrame(this.raf); this.raf = 0; this.shown = false; this.watcher.disconnect() }
  private start() { if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(this.frame) } }
  resize() {
    const r = this.el.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5)
    this.el.width = Math.max(1, Math.round(r.width * d)); this.el.height = Math.max(1, Math.round(r.height * d))
    // Closer in than the walk, so he's big enough to watch.
    this.s = this.el.height / 640; this.vw = this.el.width / this.s
  }

  drag(px: number) { this.look -= px / this.el.clientWidth * this.vw; this.idle = 0 }
  stroke() { const w = this.where(); for (let i = 0; i < 4; i++) this.hearts.push({ x: w.x - 40 + rand(this.t + i) * 80, y: w.y - 70 - i * 9, t: -i * .12 }); this.purr = 2.2 }
  drop(what: Gift) { this.drops.push({ what, t: 0 }) }
  onCat(px: number, py: number) {
    const w = this.where(), x = this.cam + px / this.el.clientWidth * this.vw, y = H - 640 + py / this.el.clientHeight * 640
    return Math.abs(x - w.x) < 85 && Math.abs(y - (w.y - 40)) < 80
  }

  /** Where he is right now, and whether he's still on his way there. */
  private where() {
    const s = this.life, move: MoveId = s?.move ?? 'nap', place = s?.place ?? 'basket', from = s?.from ?? 'basket'
    const a = AT[from] + STAND[from], b = AT[place] + STAND[place], gone = s ? Math.max(0, (Date.now() + clock.off - s.since) / 1000) : 1e9
    const far = Math.abs(b - a), going = !this.calm && gone * SPEED < far
    let x = going ? a + Math.sign(b - a) * gone * SPEED : b, dir = going ? Math.sign(b - a) : 1, run = going, lift = 0
    if (!going && move === 'chase' && !this.calm) { x = b + Math.sin(this.t * .9) * 190; dir = Math.cos(this.t * .9) < 0 ? -1 : 1; run = true }
    if (!going && move === 'type') { lift = 56; run = !this.calm && this.t % 5 < 2.4 }
    if (!going && move === 'yarn' && !this.calm) { x = b + 150 + Math.sin(this.t * 1.4) * 70; dir = Math.cos(this.t * 1.4) < 0 ? -1 : 1; run = true }
    if (!going && move === 'box') { x = b + 190; lift = 14 }
    if (!going && move === 'flower') { x = b - 175; dir = -1 }
    return { x, y: groundY(x) - lift, dir, run, going, move }
  }

  private frame = (now: number) => {
    this.raf = 0
    const dt = Math.min(.05, (now - this.last) / 1000); this.last = now; this.t += dt; this.idle += dt
    if (this.idle > 7) this.look *= Math.exp(-dt * 1.6)
    // On a wide screen the card covers the left side, so keep him to the right of it.
    const wide = this.el.clientWidth >= 768, min = wide ? -900 : 0, want = this.where().x - this.vw * (wide ? .68 : .46), max = Math.max(min, W - this.vw * (wide ? .8 : 1))
    this.look = Math.max(min - want, Math.min(max - want, this.look))
    const to = Math.max(min, Math.min(max, want + this.look))
    this.cam = Number.isNaN(this.cam) ? to : this.cam + (to - this.cam) * Math.min(1, dt * 6)
    this.purr = Math.max(0, this.purr - dt)
    for (const h of this.hearts) h.t += dt
    this.hearts = this.hearts.filter((h) => h.t < 1.6)
    for (const d of this.drops) d.t += dt
    this.drops = this.drops.filter((d) => d.t < 2.6)
    this.draw()
    if (this.shown) this.raf = requestAnimationFrame(this.frame)
  }

  private draw() {
    const { c, s } = this, h = hourNow(), stock = this.life?.stock
    const dark = clamp(h < 12 ? (6.5 - h) / 1.5 : (h - 18) / 1.5), dusk = Math.max(0, 1 - Math.abs(h - 18.4) / 1.1, 1 - Math.abs(h - 5.9) / 1.1)
    c.setTransform(1, 0, 0, 1, 0, 0)
    if (this.back.naturalWidth) {
      const k = this.back.naturalHeight / H, vh = 640
      c.drawImage(this.back, (1500 + this.cam * .35) * k, (H - vh - 60) * k, this.vw * k, vh * k, 0, 0, this.el.width, this.el.height)
    } else { c.fillStyle = '#8fc7f5'; c.fillRect(0, 0, this.el.width, this.el.height) }
    if (dusk) { c.fillStyle = `rgb(255 140 90/${dusk * .3})`; c.fillRect(0, 0, this.el.width, this.el.height) }
    if (dark) this.nightSky(dark)
    c.setTransform(s, 0, 0, s, -this.cam * s, -(H - 640) * s)

    this.ground('#8cbb45', 0)
    const put = (at: Place, f: () => void, dx = 0) => {
      const x = AT[at] + dx; if (x < this.cam - 320 || x > this.cam + this.vw + 320) return
      c.save(); c.translate(x, groundY(x) + 4); f(); c.restore()
    }
    const w = this.where(), busy = (m: MoveId) => !w.going && w.move === m
    put('basket', () => basketBack(c))
    put('bowl', () => bowl(c, !busy('eat') || this.t % 6 < 4))
    put('easel', () => PROPS[3]({ c, ink: false }, { t: this.t, n: 0, k: 0 }, this.pics))
    put('pi', () => PROPS[4]({ c, ink: false }, { t: this.calm ? 1 : this.t, n: busy('type') ? 1 : 0, k: 0 }, []))
    put('dog', () => PROPS[1]({ c, ink: false }, { t: this.calm ? 0 : this.t, n: 0, k: 0 }, []), busy('chase') && !this.calm ? 90 + Math.sin(this.t * .9 + .5) * 190 : 0)
    put('sign', () => PROPS[5]({ c, ink: false }, { t: this.calm ? 0 : this.t, n: 0, k: 0 }, []))
    put('mail', () => PROPS[6]({ c, ink: false }, { t: this.t, n: 0, k: 0 }, []))
    if (stock) {
      if (stock.box && !busy('box')) put('basket', () => present(c, 'box'), 190)
      if (stock.yarn && !busy('yarn')) put('basket', () => present(c, 'yarn'), 122)
      for (let i = 0; i < Math.min(5, stock.flower); i++) put('basket', () => present(c, 'flower'), -130 - i * 20)
      for (let i = 0; i < Math.min(3, stock.fish); i++) put('bowl', () => present(c, 'fish'), 90 + i * 46)
    }
    if (dark) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgb(22 22 74/${dark * .5})`; c.globalCompositeOperation = 'multiply'; c.fillRect(0, 0, this.el.width, this.el.height); c.restore() }
    this.cat(w, dark)
    put('basket', () => basketFront(c))
    this.ground(dark > .5 ? '#2c4a33' : '#6a9a30', 96)

    for (const d of this.drops) {
      const k = Math.min(1, d.t / .8), x = w.x + 95 * (w.x > W - 200 ? -1 : 1), y = groundY(x) - (1 - k * k) * 620 - (d.t > .8 ? Math.abs(Math.sin((d.t - .8) * 8)) * 34 * Math.exp(-(d.t - .8) * 3) : 0)
      c.save(); c.globalAlpha = clamp((2.6 - d.t) * 2); c.translate(x, y); present(c, d.what); c.restore()
    }
    for (const v of this.hearts) if (v.t > 0) {
      c.save(); c.globalAlpha = clamp(1.6 - v.t); c.translate(v.x + Math.sin(v.t * 5) * 6, v.y - v.t * 70); path(p(c), 'M0 8C-20-6-10-20 0-9 10-20 20-6 0 8Z', '#e4628c'); c.restore()
    }
    this.speak(w)
  }

  private cat(w: ReturnType<Den['where']>, dark: number) {
    const { c } = this, rest = !w.going && (w.move === 'nap' || w.move === 'sleep'), t = this.calm ? 1 : this.t
    if (!w.going && w.move === 'yarn') { const x = w.x + w.dir * 62; c.save(); c.translate(x, groundY(x)); c.rotate(0); present(c, 'yarn'); c.restore() }
    c.save(); c.translate(w.x, w.y + (rest || w.x === AT.basket ? -8 : 2))
    if (rest || w.x === AT.basket) c.translate(0, -4)
    c.save(); c.scale(1.35, 1.35); glow(c, dark * .28); c.restore()
    if (rest) {
      c.scale(1.35, 1.35); curled(c, t)
      c.fillStyle = dark > .5 ? '#fff' : '#16264a'; c.font = '700 17px Zen, sans-serif'
      for (let i = 0; i < 3; i++) { const k = this.calm ? .3 + i * .2 : (t * .35 + i / 3) % 1; c.globalAlpha = Math.sin(k * Math.PI); c.fillText('z', -50 - k * 26, -48 - k * 44) }
    } else {
      c.scale(w.dir * 1.5, 1.5)
      const nod = !w.going && (w.move === 'eat' || w.move === 'fish' || w.move === 'flower') && !this.calm ? Math.max(0, Math.sin(t * 5)) * .12 : 0
      const wash = !w.going && w.move === 'wash' && !this.calm ? Math.sin(t * 6) * .05 : 0
      c.rotate(nod + wash); cat(c, { step: this.calm ? 0 : t * (w.move === 'chase' || w.going ? 10 : 7), moving: w.run && !this.calm, air: 0, t, look: 0 })
    }
    c.restore()
    if (!w.going && w.move === 'box') { c.save(); c.translate(w.x, groundY(w.x) + 4); box(p(c), -50, -46, 100, 46, 3, '#c9975f'); path(p(c), 'M-50-46L-68-34V-26L-50-40Z', '#dcb07a'); path(p(c), 'M50-46L68-34V-26L50-40Z', '#dcb07a'); c.restore() }
    if (!w.going && w.move === 'paint' && !this.calm) for (let i = 0; i < 5; i++) {
      const k = (t * .8 + i * .2) % 1; dot(p(c), w.x + 60 + k * 60, w.y - 80 - Math.sin(k * 3.1) * 50 - i * 9, 5 * (1 - k) + 1, ['#e4628c', '#f5c22f', '#14ade8', '#55a866', '#d9a6dd'][i])
    }
  }

  private speak(w: ReturnType<Den['where']>) {
    const { c } = this, s = this.life
    const said = this.purr > 0 ? 'prrrrr' : s?.say && Date.now() + clock.off - s.since < 90_000 ? s.say : ''
    if (!said) return
    c.font = '700 21px Zen, sans-serif'; c.textAlign = 'center'
    const max = Math.min(300, this.vw - 70), rows: string[] = ['']
    for (const word of said.split(' ')) { const n = rows.length - 1, next = `${rows[n]} ${word}`.trim(); if (c.measureText(next).width > max && rows[n]) rows.push(word); else rows[n] = next }
    const wide = Math.max(...rows.map((r) => c.measureText(r).width)) + 34, tall = rows.length * 27 + 20
    const x = Math.max(this.cam + wide / 2 + 14, Math.min(this.cam + this.vw - wide / 2 - 14, w.x + 34)), y = w.y - 172 - tall
    box(p(c), x - wide / 2, y, wide, tall, 14, '#fff')
    c.beginPath(); c.moveTo(w.x + 14, y + tall - 1); c.lineTo(w.x + 26, y + tall + 19); c.lineTo(w.x + 42, y + tall - 1); fill(p(c), '#fff')
    c.fillStyle = '#16264a'; rows.forEach((r, i) => c.fillText(r, x, y + 30 + i * 27))
  }

  private nightSky(k: number) {
    const { c } = this, w = this.el.width, h = this.el.height
    c.fillStyle = `rgb(20 20 70/${k * .74})`; c.fillRect(0, 0, w, h)
    for (let i = 0; i < 70; i++) { c.globalAlpha = k * (.45 + (this.calm ? .3 : Math.sin(this.t * 1.5 + i) * .35)); c.fillStyle = '#fff'; c.beginPath(); c.arc(rand(i) * w, rand(i + 99) * h * .55, (1 + rand(i + 9) * 1.6) * this.s, 0, 7); c.fill() }
    c.globalAlpha = 1
    const life = (this.t * .12) % 1
    if (!this.calm && life < .12) { const a = life / .12, x = w * (.85 - a * .4), y = h * (.08 + a * .2), g = c.createLinearGradient(x, y, x + 120, y - 55); g.addColorStop(0, `rgb(255 255 255/${Math.sin(a * 3.14) * k})`); g.addColorStop(1, 'rgb(255 255 255/0)'); c.strokeStyle = g; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 120, y - 55); c.stroke() }
  }
  private ground(color: string, dy: number) {
    const { c } = this, a = this.cam - 30, b = this.cam + this.vw + 30
    c.beginPath(); c.moveTo(a, H + 20); for (let x = a; x <= b; x += 20) c.lineTo(x, groundY(x) + dy + (dy ? Math.sin(x / 90) * 7 : 0)); c.lineTo(b, H + 20); c.fillStyle = color; c.fill()
    for (let i = Math.floor(a / 52); i * 52 < b; i++) {
      const r = rand(i + dy), x = i * 52 + r * 34, y = groundY(x) + dy + 10 + r * 26, hh = 15 + r * 15, tip = x + (this.calm ? 0 : Math.sin(this.t * 1.5 + x / 80) * 3)
      if (!dy && Object.values(AT).some((v) => Math.abs(v - x) < 130)) continue
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x, y - hh / 2, tip, y - hh); line(p(c), '#4d7f2a', 3)
      const col = ['#fff', '#d9a6dd', '#f9d45c', '#f58fb4'][Math.floor(rand(i + 7) * 4)]
      for (let k = 0; k < 5; k++) dot(p(c), tip + Math.cos(k * 1.257) * 5, y - hh + Math.sin(k * 1.257) * 5, 3.8, col)
      dot(p(c), tip, y - hh, 2.8, '#ffd94a')
    }
  }
}
