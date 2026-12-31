// The way in to each of the main pages. Quick, because people click these a lot.
// Except for Work, each one covers the screen, the page changes underneath, and it uncovers again.
import { clamp, glow, onScreen, rand, span, spring, type Scene } from './ease'
import { astronaut, box, cat, dot, line, path, type C, type Pen } from './props'
import { LAB } from './lab'
import type { Page, Spot } from './travel'

const HOP = .48
const big = (h: number) => h / 900 * 1.5
const mix = (a: number, b: number, k: number) => a + (b - a) * k
const sitting = { step: 0, moving: false, air: 0, t: 1, look: 0 }
const flying = { step: 0, moving: true, air: 99, t: 1, look: 0 }

/** Leaps from wherever it was to (x, y), feet first. */
function hop(c: C, t: number, h: number, from: Spot, x: number, y: number) {
  const k = clamp(t / HOP), s = mix(from.size, big(h), k), way = x < from.x - 5 ? -1 : 1
  c.save(); c.translate(mix(from.x, x, k), mix(from.y, y, k) - Math.sin(k * Math.PI) * h * .2); c.scale(s * way, s)
  if (!from.suit) glow(c, 1 - k)
  c.translate(0, -34); c.rotate(mix(-.45, .3, k))
  if (from.suit) astronaut(c, t); else { c.translate(0, 34); cat(c, flying) }
  c.restore()
}

/** The briefcase. Origin at the middle of the bottom. Draw the back, then what's in it, then the front. */
function caseBack(c: C, open: number) {
  const p: Pen = { c, ink: false }
  if (open < .04) { c.beginPath(); c.moveTo(-20, -92); c.bezierCurveTo(-20, -116, 20, -116, 20, -92); line(p, '#5b361b', 8); return }
  c.save(); c.translate(0, -90); c.scale(1, open)
  box(p, -88, -84, 176, 88, 10, '#7c4c28'); box(p, -78, -75, 156, 76, 5, '#f3d9b1'); box(p, -64, -62, 56, 30, 3, '#e2bd88'); box(p, 8, -62, 56, 30, 3, '#e2bd88'); c.restore()
}
function caseFront(c: C) {
  const p: Pen = { c, ink: false }
  box(p, -90, -94, 180, 94, 10, '#9a6236'); box(p, -90, -94, 180, 22, 9, '#b3763f')
  for (const x of [-60, 42]) box(p, x, -82, 18, 22, 3, '#f9d45c')
  box(p, -26, -54, 52, 26, 3, '#fff'); c.fillStyle = '#16264a'; c.font = '700 14px Zen, sans-serif'; c.textAlign = 'center'; c.fillText('ADIL', 0, -36)
}

const small = typeof document === 'undefined' ? null : document.createElement('canvas')
/** The cat, but made of squares this many pixels wide. Feet at x, y. */
function pixelCat(c: C, x: number, y: number, s: number, px: number, moving: boolean, t: number) {
  if (px < 1.5 || !small) { c.save(); c.translate(x, y); c.scale(s, s); cat(c, { ...sitting, moving, air: moving ? 99 : 0 }); c.restore(); return }
  const w = small.width = Math.ceil(150 * s / px), h = small.height = Math.ceil(120 * s / px), g = small.getContext('2d')!
  g.setTransform(s / px, 0, 0, s / px, w / 2, h - 8 * s / px); cat(g, { ...sitting, moving, air: moving ? 99 : 0, t })
  c.imageSmoothingEnabled = false; c.drawImage(small, Math.round((x - w * px / 2) / px) * px, Math.round((y - (h - 8 * s / px) * px) / px) * px, w * px, h * px); c.imageSmoothingEnabled = true
}

/** The cat as a pencil. Origin at the point. */
function pencil(c: C) {
  const p: Pen = { c, ink: false }
  path(p, 'M0 0L-13-34H13Z', '#f3d9b1'); path(p, 'M0 0L-5-13H5Z', '#14182b')
  path(p, 'M-13-34H13V-128H-13Z', '#f5c22f'); path(p, 'M-4-34H4V-128H-4Z', '#ffdf73'); path(p, 'M-13-128H13V-140H-13Z', '#c3cad8')
  path(p, 'M-19-162L-18-186-5-174Z', '#14182b'); path(p, 'M19-162L18-186 5-174Z', '#14182b')
  c.fillStyle = '#14182b'; c.beginPath(); c.ellipse(0, -157, 20, 18, 0, 0, 7); c.fill()
  for (const d of [-7.5, 7.5]) { dot(p, d, -158, 4.6, '#ffd94a'); c.fillStyle = '#14182b'; c.beginPath(); c.ellipse(d, -156, 1.6, 3.4, 0, 0, 7); c.fill() }
  dot(p, 0, -150, 1.9, '#e98aa6')
}

const PAINT = ['#4a9fe8', '#f9d45c', '#e4628c', '#55a866', '#8a6fd8', '#ff9d5c']
const TILES = ['#17b0a0', '#12958a', '#ffb25a', '#ff8a3c', '#1f1d52']

/** A play triangle, or the way in through one. r: middle to corner. */
function triangle(c: C, x: number, y: number, r: number) {
  c.beginPath(); for (const a of [0, 2.094, 4.189]) c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
  c.closePath()
}

export const SHORT: Record<Page, Scene> = {
  ...LAB,
  // everything gets packed into a briefcase, and the work comes out
  work: {
    swap: 1.12, arrive: 1.7, end: 1.95,
    draw(c, t, w, h, from, page) {
      const x = w / 2, y = h * .72, s = big(h), shut = span(t, .82, .92) * (1 - span(t, 1.16, 1.26))
      if (t < this.arrive) {
        const k = t < this.swap! ? 1 - span(t, .34, .84) : span(t, 1.18, 1.68), my = y - 100 * s
        page.style.transformOrigin = `${x}px ${my + scrollY}px`
        page.style.transform = `scale(${Math.max(.0001, k)}) rotate(${(1 - k) * (t < 1 ? -14 : 10)}deg)`
        page.style.clipPath = k < 1 ? onScreen(h) : ''
      }
      const away = span(t, 1.36, 1.9), hit = t > .92 ? Math.exp(-(t - .92) * 12) : 0, rattle = t > .92 && t < 1.16 ? Math.sin(t * 75) * .05 : 0
      const size = s * Math.max(0, spring(t - .04))
      c.save(); c.translate(x, y + away * h * .6); c.rotate(rattle); c.scale(size * (1 + hit * .14), size * (1 - hit * .2))
      caseBack(c, 1 - shut)
      if (t > HOP && shut < .5) {
        // ducks down as the lid shuts, and pops up again when it opens
        const up = t < 1 ? 1 - span(t, .74, .86) : spring(t - 1.2)
        c.save(); c.beginPath(); c.rect(-90, -260, 180, 180); c.clip(); c.translate(-6, -54 + (1 - up) * 80); cat(c, { ...sitting, t: 2 }); c.restore()
      }
      caseFront(c); c.restore()
      if (t < HOP) hop(c, t, h, from, x, y - 20 * s)
    },
  },

  // curls up, rolls, and turns into a play button
  videos: {
    arrive: 1.22, end: 1.75,
    draw(c, t, w, h, from) {
      const x = w / 2, y = h * .5, s = big(h), far = Math.hypot(w, h)
      if (t < HOP) { hop(c, t, h, from, x, y + 34 * s); return }
      const red = span(t, .6, .82), press = t > .9 && t < 1.02 ? Math.sin((t - .9) / .12 * Math.PI) : 0
      const r = (36 + red * 20) * s * (1 - press * .18) + span(t, 1, this.arrive) * far * .62
      const turn = (1 - span(t, HOP, .9)) * -12.566
      c.save(); c.translate(x, y); c.rotate(turn)
      c.fillStyle = `color-mix(in oklab, #e8332a ${red * 100}%, #14182b)`
      if (red < 1) for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 30 * s, -14 * s); c.lineTo(d * 27 * s, (-54 + red * 34) * s); c.lineTo(d * 6 * s, -30 * s); c.fill() }
      c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill()
      if (red < .6) { const p: Pen = { c, ink: false }; for (const d of [-1, 1]) dot(p, d * 11 * s, -6 * s, 5.5 * s * (1 - red), '#ffd94a') }
      c.restore()
      const grow = span(t, .7, .88) * 27 * s * (1 - press * .2)
      if (t < this.arrive) { c.fillStyle = '#fff'; triangle(c, x + grow * .1, y, grow); c.fill(); return }
      // the triangle is the way in
      const k = clamp((t - this.arrive) / (this.end - this.arrive))
      c.globalCompositeOperation = 'destination-out'; triangle(c, x, y, 27 * s + k * k * far * 1.7); c.fill(); c.globalCompositeOperation = 'source-over'
    },
  },

  // goes 8-bit and hits its head on the page
  games: {
    arrive: 1.32, end: 1.85,
    draw(c, t, w, h, from) {
      const s = big(h), x = w / 2, floor = h * .7, unit = Math.max(3, Math.round(6 * s)), by = floor - 215 * s
      const size = Math.ceil(Math.max(w, h) / 18), hit = .93
      if (t > hit) {
        // squares spread out from the block, then go the same way
        for (let gy = 0; gy * size < h; gy++) for (let gx = 0; gx * size < w; gx++) {
          const mx = (gx + .5) * size, my = (gy + .5) * size, d = Math.hypot(mx - x, my - by) / Math.hypot(w, h) + rand(gx * 13 + gy * 57) * .12
          const k = clamp((t - hit - d * .4) / .06) * (1 - clamp((t - this.arrive - d * .55) / .08))
          if (k <= 0) continue
          const q = Math.ceil(size * k / 4) * 4 >= size - 3 ? size + 1 : size * Math.ceil(k * 4) / 4
          c.fillStyle = TILES[Math.floor(rand(gx * 7 + gy * 31) * 5)]; c.fillRect(Math.floor(mx - q / 2), Math.floor(my - q / 2), Math.ceil(q), Math.ceil(q))
        }
      }
      const show = spring(t - .2), bump = t > hit ? Math.sin(clamp((t - hit) / .16) * Math.PI) * 26 * s : 0, gone = t > this.arrive + .05
      if (t > .2 && !gone) {
        const b = 62 * s * Math.min(1.1, show), top = by - b / 2 - bump
        c.fillStyle = '#7a3d12'; c.fillRect(x - b / 2 - unit, top - unit, b + unit * 2, b + unit * 2)
        c.fillStyle = t > hit ? '#c98a4a' : '#ffb42e'; c.fillRect(x - b / 2, top, b, b)
        c.fillStyle = '#7a3d12'; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) c.fillRect(x - b / 2 + unit * .7 + i * (b - unit * 2.4), top + unit * .7 + j * (b - unit * 2.4), unit, unit)
        if (t < hit) { c.fillStyle = '#fff'; c.font = `700 ${46 * s}px ui-monospace, Menlo, monospace`; c.textAlign = 'center'; c.fillText('?', x, top + b / 2 + 16 * s) }
        if (t > hit) { // a coin, turning over
          const k = clamp((t - hit) / .36), cw = 34 * s * Math.abs(Math.cos(k * 9)) + unit
          c.fillStyle = '#7a3d12'; c.fillRect(x - cw / 2 - unit, top - (66 + k * 70) * s - unit, cw + unit * 2, 46 * s + unit * 2); c.fillStyle = '#ffd94a'; c.fillRect(x - cw / 2, top - (66 + k * 70) * s, cw, 46 * s)
        }
      }
      if (t < HOP) { hop(c, t, h, from, x, floor); return }
      const px = 1 + Math.round(span(t, HOP, .7) * 3) / 3 * (unit - 1), jump = clamp((t - .74) / .4), fall = clamp((t - 1.14) / .5)
      const rise = 4 * jump * (1 - jump) * (floor - by - 92 * s)
      pixelCat(c, x, floor - (jump < 1 ? rise : 0) + fall * fall * h * .6, s, px, t > .74, t)
    },
  },

  // runs back and forth with paint on its feet until there's no page left, then it all melts
  art: {
    arrive: 1.3, end: 2.05,
    draw(c, t, w, h, from) {
      const rows = 5, band = h / rows, run = clamp((t - .3) / .92) * rows, melt = clamp((t - this.arrive) / (this.end - this.arrive))
      const rowY = (i: number) => (i + .5) * band, edge = band * .62
      const side = (i: number, k: number) => (i % 2 ? w + edge - k * (w + edge * 2) : -edge + k * (w + edge * 2))
      c.save()
      if (melt) {
        // runs down the page faster in some places than others
        c.beginPath(); c.moveTo(0, h * 3)
        for (let px = 0; px <= w + 12; px += 12) {
          const u = px / w * 9, wave = .5 + .28 * Math.sin(u * 1.3 + 1) + .22 * Math.sin(u * 2.9 + 4)
          c.lineTo(px, -30 + melt * melt * (1.05 + wave * 1.1) * (h + 60))
        }
        c.lineTo(w + 12, h * 3); c.fill(); c.clip(); c.translate(0, melt * melt * h * .55)
      }
      c.lineCap = 'round'
      for (let i = 0; i < rows && run > i; i++) {
        const k = Math.min(1, run - i), a = side(i, 0), b = side(i, k), dir = i % 2 ? -1 : 1
        const wet = (y: number, thick: number, color: string, wob: number, lag: number) => {
          const end = b - dir * lag; if ((end - a) * dir < 0) return
          c.strokeStyle = color; c.lineWidth = thick; c.beginPath()
          for (let q = 0; q <= 24; q++) c.lineTo(mix(a, end, q / 24), y + Math.sin(mix(a, end, q / 24) / 90 + wob) * band * .035)
          c.stroke()
        }
        const main = PAINT[i % 6]
        for (let j = -3; j <= 3; j++) wet(rowY(i) + j * band * .17, band * .3, main, i * 2 + j, rand(i * 9 + j + 5) * band * .4)
        for (let j = 0; j < 5; j++) wet(rowY(i) + (rand(i * 5 + j) - .5) * band, band * (.03 + rand(i + j * 3) * .05), j % 2 ? 'rgb(255 255 255/.45)' : PAINT[(i + j + 1) % 6], i + j * 2, band * (.2 + rand(j + i * 4) * .4))
      }
      if (melt) { // nothing shows through between the strokes
        c.globalCompositeOperation = 'destination-over'; c.fillStyle = PAINT[0]; c.fillRect(-20, -h, w + 40, h * 4); c.globalCompositeOperation = 'source-over'
      }
      c.restore()
      const s = Math.min(big(h), band / 105)
      if (t < .3) { // up to the top left corner
        const k = t / .3; c.save(); c.translate(mix(from.x, -edge, k), mix(from.y, rowY(0) + 34 * s, k) - Math.sin(k * 3.14) * h * .1); c.scale(-s, s); glow(c, 1 - k); c.rotate(-.3)
        if (from.suit) { c.translate(0, -34); astronaut(c, t) } else cat(c, flying)
        c.restore()
      } else if (run < rows) {
        const i = Math.floor(run); c.save(); c.translate(side(i, run - i), rowY(i) + 38 * s); c.scale((i % 2 ? -1 : 1) * s, s); cat(c, { step: t * 34, moving: true, air: 0, t: t * 2, look: 0 }); c.restore()
      }
    },
  },

  // becomes a pencil, fills a sheet, and turns it over
  writing: {
    arrive: 1.38, end: 1.95,
    draw(c, t, w, h, from) {
      const s = big(h), sheet = span(t, .2, .52), turn = clamp((t - this.arrive) / (this.end - this.arrive)), fold = w - turn * turn * (3 - 2 * turn) * (w * 1.35)
      const margin = Math.max(24, w * .12), lines = 5, gap = h * .15, first = h * .24
      const at = (u: number): [number, number] => { // u: which line, and how far along it
        const i = Math.min(lines - 1, Math.floor(u)), k = Math.min(1, u - i), len = (w - margin * 2) * (i === lines - 1 ? .55 : 1 - rand(i + 3) * .12), q = k * len
        const word = Math.max(0, Math.sin(q / 46 + i * 2.3) * .75 + Math.sin(q / 27 + i * 5) * .5 + .6) / 1.85
        return [margin + q + Math.sin(q / 7) * 9 * s * word, first + i * gap - Math.cos(q / 7) * 15 * s * word]
      }
      const wrote = clamp((t - .66) / .66) * lines
      if (sheet) {
        c.save(); c.beginPath(); c.rect(0, 0, Math.max(0, fold), h); c.clip(); c.translate(0, (1 - sheet) * h)
        c.fillStyle = '#fffdf6'; c.fillRect(0, 0, w, h)
        c.strokeStyle = '#cfe0f5'; c.lineWidth = 2; c.beginPath(); for (let y = first + 22 * s; y < h; y += gap / 2) { c.moveTo(0, y); c.lineTo(w, y) } c.stroke()
        c.strokeStyle = '#f0a5b8'; c.beginPath(); c.moveTo(margin * .7, 0); c.lineTo(margin * .7, h); c.stroke()
        c.strokeStyle = '#3f55b8'; c.lineWidth = 4 * s; c.lineCap = c.lineJoin = 'round'
        for (let i = 0; i < lines && wrote > i; i++) { c.beginPath(); for (let u = i; u < Math.min(i + .999, wrote); u += .004) c.lineTo(...at(u)); c.stroke() }
        c.restore()
        if (turn) { // the back of the sheet, curling over
          const back = Math.min((w - fold) * .5, w * .3), g = c.createLinearGradient(fold - back, 0, fold, 0)
          g.addColorStop(0, '#e9e4d4'); g.addColorStop(.35, '#fffdf6'); g.addColorStop(.8, '#f6f1e2'); g.addColorStop(1, '#cfc8b4')
          const shade = c.createLinearGradient(fold, 0, fold + 60, 0); shade.addColorStop(0, 'rgb(22 38 74/.28)'); shade.addColorStop(1, 'rgb(22 38 74/0)')
          c.fillStyle = shade; c.fillRect(fold, 0, 60, h)
          c.fillStyle = g; c.beginPath(); c.moveTo(fold, 0); c.quadraticCurveTo(fold - back * .5, 16, fold - back, 34); c.lineTo(fold - back, h + 34); c.lineTo(fold, h); c.fill()
        }
      }
      const [px, py] = at(0)
      if (t < HOP) { hop(c, t, h, from, px + 30 * s, py + h * .05); return }
      const thin = span(t, HOP, .64), out = clamp((t - 1.32) / .4)
      const [nx, ny] = at(Math.min(lines - .001, wrote)), lean = .5 + Math.sin(t * 40) * .06 * (wrote > 0 && !out ? 1 : 0)
      c.save(); c.translate(mix(px + 30 * s, nx, thin), mix(py + h * .05, ny, thin) - Math.sin(out * 2.2) * h * .16 + out * out * h * 1.1); c.rotate(lean * thin + out * 5)
      if (thin < .55) { const k = thin / .55; c.scale(s * (1 - k * .75), s * (1 + k * .9)); cat(c, sitting) } else { const k = (thin - .55) / .45; c.scale(s * .82 * (.4 + k * .6), s * .82 * (1.25 - k * .25)); pencil(c) }
      c.restore()
    },
  },
}
