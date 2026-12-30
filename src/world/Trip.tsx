import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { astronaut, cat, cloud, container, type C } from './props'
import { onTravel, ROADS, stage, type Kind, type Spot } from './travel'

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

/** Cuts a page down to the part you can see, so moving it doesn't scroll in the rest. */
const onScreen = (h: number) => `inset(${scrollY}px 0 calc(100% - ${scrollY + h}px) 0)`

/** Each scene draws itself at time t (seconds) and moves the page behind it. */
// swap: when the new page replaces the old one, if that's before arrive.
interface Scene { swap?: number; arrive: number; end: number; draw: (c: C, t: number, w: number, h: number, from: Spot, page: HTMLElement) => void }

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
        c.save(); c.translate(x + Math.cos(a) * d, y + Math.sin(a) * d); glow(c, s * (1 - pull)); c.rotate(pull * 9)
        c.scale(s * (1 + pull * .9), s * (1 - pull * .35)); c.translate(0, 34)
        cat(c, { step: k ? t * 22 : 0, moving: k > 0, air: 0, t: 1, look: 0 }); c.restore()
      }
    },
  },
  cloud: {
    arrive: 4.75, end: 5.5,
    draw(c, t, w, h, from, page) {
      const s = from.size * 1.25, clear = span(t, this.arrive, this.end)
      if (t < this.arrive) {
        const enter = span(t, 0, .6), fall = clamp((t - .85) / .27) ** 2, pop = spring(t - 1.45), heave = span(t, 2, 2.3)
        const lift = clamp((t - 2.3) / .85), up = lift * lift * (3 - 2 * lift)
        page.style.clipPath = up ? onScreen(h) : ''
        const jolt = t > 1.12 ? Math.exp(-(t - 1.12) * 9) : 0
        // the page jumps when the box lands, and drops away on lift-off
        page.style.transform = up ? `translateY(${up * h * 1.05}px)` : jolt > .02 ? `translate(${Math.sin(t * 90) * 5 * jolt}px,${Math.cos(t * 70) * 11 * jolt}px)` : ''
        if (from.suit) { // night, violet, morning
          const k = span(t, 2.45, 3.35) * 200
          document.documentElement.style.setProperty('--dawn', k < 100 ? `color-mix(in oklab,#7f86e6 ${k}%,#0b0d1f)` : `color-mix(in oklab,#d6ebfd ${k - 100}%,#7f86e6)`)
        }
        if (from.suit && up) { // still space up here, until the sun comes up
          c.fillStyle = '#fff'; const edge = up * h * 1.05
          for (let i = 0; i < 110; i++) { const sy = rand(i + 60) * h * 1.3 - h * .3 + up * h * .3; if (sy < edge - 4) { c.globalAlpha = (1 - span(t, 2.75, 3.3)) * (.4 + rand(i) * .6); c.beginPath(); c.arc(rand(i + 7) * w, sy, .8 + rand(i + 3) * 1.8, 0, 7); c.fill() } }
          c.globalAlpha = 1
        }
        if (up > .5) replicas(c, t - 3.05, w, h, s)
        if (t < 1.12) {
          c.save(); c.translate(from.x, from.y); c.scale(from.size, from.size)
          if (from.suit) {
            // floats over from where it was on the page
            const k = 1 - span(t, 0, .6); c.save(); c.translate((stage.trail - from.x) / from.size * k, -34 + (h - from.y - 8) * k + Math.sin(t * 4) * 5)
            c.scale(1.2 - k * .48, 1.2 - k * .48); c.rotate(-.12 + Math.sin(t * 3) * .12 + k * 6.283); astronaut(c, t); c.restore()
          } else { glow(c, 1); cat(c, { step: 0, moving: false, air: 0, t: 1, look: 0 }) }
          if (t > .5) { c.fillStyle = '#e4628c'; c.font = '400 40px Dela, sans-serif'; c.textAlign = 'center'; c.fillText('!', 44, -84 - spring(t - .5) * 8) }
          c.restore()
        }
        const y = from.y + up * (h * .64 - from.y) - (1 - fall) * 130 * s - (1 - enter) * (from.y + 60)
        c.save(); c.translate(from.x + up * (w / 2 - from.x), y); c.scale(s, s)
        rig(c, { t, pop, squash: jolt * .3, slack: fall * 130 * (1 - heave) - heave * (1 - up) * 8, strain: heave * (1 - span(t, 2.45, 2.8)), stamp: clamp((t - 1.8) / .14), label: 'cat:latest', color: 0, suit: from.suit, sway: Math.sin(t * 5) * .05 * (up || 1 - fall) })
        c.restore()
        if (t > 1.12) puff(c, from.x, from.y, s, 1 - span(t, 1.12, 1.6))
        const say = LINES.filter(([at]) => t > at).at(-1)
        if (say) prompt(c, w, h, say[1], t - say[0])
      }
      // a bank of cloud comes down over the screen, then carries on past
      const rise = span(t, 4.05, 4.72)
      if (rise > 0) {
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
  home: {
    // the pages change while the cat is sitting in the cloud, when nothing is moving
    swap: 1.4, arrive: 2.85, end: 3.4,
    draw(c, t, w, h, from, page) {
      // one camera all the way down: the old page is at the top, the walk is four screens below
      const DEEP = 4, fell = 1.9 * span(t, .22, 1.35) + 2.1 * span(t, 1.52, 2.75), rush = Math.abs(1.9 * span(t + .02, .22, 1.35) + 2.1 * span(t + .02, 1.52, 2.75) - fell) * 25
      const off = (t < this.swap! ? -fell : DEEP - fell) * h
      if (t < this.arrive) {
        page.style.transform = `translateY(${off}px)`
        page.style.clipPath = t < this.swap! ? onScreen(h) : ''
      }
      const world = t < this.swap! ? null : stage.world, land = world?.catSpot() ?? { x: w * .36, y: h * .8, size: h / 900 * 1.15, t }
      const floor = land.y - (t < this.arrive ? off : 0)

      const drift = (count: number, seed: number, par: number, a: number, b: number, size: number) => {
        for (let i = 0; i < count; i++) {
          const y = h * (.5 + (a + (i + rand(i + seed) * .8) / count * (b - a) - fell) * par), k = size * (.7 + rand(i + seed + 5) * .7)
          if (y < -160 || y > h + 160) continue
          c.save(); c.translate(((i * .382 + rand(seed)) % 1) * w, y); c.scale(k, k * (1 + rush * .05)); cloud(c, '#fff', '#c9def6'); c.restore()
        }
      }
      if (t < 2.8) {
        c.globalAlpha = .75; drift(9, 11, .5, 1.3, 2.7, .8); c.globalAlpha = 1
        c.strokeStyle = 'rgb(255 255 255/.7)'; c.lineWidth = 3; c.lineCap = 'round'
        for (let i = 0; i < 16; i++) {
          const y = ((rand(i + 30) * 5 - fell * 1.6) % 1.2 + 1.2) % 1.2 * h - h * .1, long = rush * h * .07
          if (long < 14 || y < (fell < 1 ? (1 - fell) * h : 0) || (fell > DEEP - 1 && y > (DEEP - fell) * h - long)) continue
          c.beginPath(); c.moveTo(rand(i + 3) * w, y); c.lineTo(rand(i + 3) * w, y + long); c.stroke()
        }
        if (fell < 1.3) fringe(c, w, (1 - fell) * h + 130 * (1 - span(t, 0, .4)), 1)
        if (fell > 2.8) fringe(c, w, (DEEP - fell) * h - 110 * span(t, 2.52, 2.75), 40)
        drift(5, 23, 1, .8, 3.1, 1.3)
      }

      // up out of the page, over the top, a bounce, a somersault, and down
      const rest = h * .56, jump = clamp(t / .5), sink = t > 1.2 && t < 1.56 ? Math.sin((t - 1.2) / .36 * Math.PI) : 0
      const x0 = stage.trail || from.x, hop = clamp((t - 1.52) / .66), dive = clamp((t - 2.18) / .67)
      const x = x0 + (w / 2 - x0) * span(t, 0, 1.1) + (land.x - w / 2) * span(t, 1.65, 2.8)
      let y = h * 1.14 - (1 - (1 - jump) ** 2) * h * .84 + (rest - h * .3) * span(t, .5, 1.25) + sink * 26
      y -= Math.sin(hop * Math.PI) * h * .24
      y += dive * dive * (floor - rest)
      const down = t > this.arrive, after = t - this.arrive, wob = down ? Math.exp(-after * 9) * Math.cos(after * 20) * .3 : sink * .28 - Math.min(.16, rush * .035)
      const size = land.size * (1 + .45 * (1 - span(t, 1.9, 2.8)))

      // the cloud it lands on, left behind as soon as it lets go
      const cy = rest + (1.9 - fell) * h + 52 * size + sink * 30
      if (cy > -150 && cy < h + 150) { c.save(); c.translate(w / 2, cy); c.scale(1.9 * size * (1 + sink * .16), 1.9 * size * (1 - sink * .24)); smiler(c, t, sink > .3 ? 1 : 0); c.restore() }

      if (t > 2.4) { const near = down ? 1 : span(t, 2.4, this.arrive); c.fillStyle = `rgb(20 24 43/${.22 * near})`; c.beginPath(); c.ellipse(land.x, floor + 3 * size, 30 * size * near, 5.2 * size * near, 0, 0, 7); c.fill() }
      const turn = down ? 0 : -.5 * (1 - span(t, .1, .7)) + .28 * span(t, .45, .9) - .28 * span(t, 1.1, 1.3) + 6.283 * span(t, 1.55, 2.2) + .2 * Math.sin(dive * Math.PI)
      c.save(); c.translate(x, y); c.scale(size * (1 + wob * .8), size * (1 - wob))
      if (fell < 1.2 && !from.suit) glow(c, 1 - span(t, .5, .9))
      c.translate(0, -34); c.rotate(turn)
      if (from.suit && t < 1.4) { c.scale(1.15, 1.15); astronaut(c, t) } else { c.translate(0, 34); cat(c, { step: t * 9, moving: !down && !sink, air: down || sink ? 0 : 99, t: down ? land.t : t, look: 0 }) }
      c.restore()
      if (from.suit && t > 1.4 && t < 2.6) { const k = t - 1.4; c.save(); c.translate(x + k * w * .3, rest - 70 * size - k * h * .9 + k * k * h * .5); c.rotate(k * 7); c.scale(size, size); helmet(c); c.restore() }
      if (t < 2.7) drift(3, 47, 1.6, 1, 3, 2)
      if (down) puff(c, land.x, floor, size, 1 - span(after, 0, .5))
    },
  },
}

const LINES: [number, string][] = [[.1, 'docker build -t cat .'], [1.5, 'docker push cat:latest'], [2.75, 'kubectl scale cat --replicas=99']]

/** Dust kicked up by a landing. left: 1 down to 0. */
function puff(c: C, x: number, y: number, s: number, left: number) {
  if (left <= 0) return
  const k = 1 - left; c.globalAlpha = left; c.fillStyle = '#fff'
  for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(x + (i % 2 ? 1 : -1) * (60 + rand(i) * 30 + k * 90) * s, y - (6 + rand(i + 4) * 22 * k) * s, (9 + rand(i + 7) * 13) * s * (.6 + k * .6), 0, 7); c.fill() }
  c.globalAlpha = 1
}

/** 0 to 1 with a bounce past the end. */
const spring = (t: number) => (t <= 0 ? 0 : 1 - Math.exp(-t * 9) * Math.cos(t * 17))

/** A command being typed, so you know who to blame. */
function prompt(c: C, w: number, h: number, text: string, t: number) {
  const size = Math.min(20, w / 25), full = `$ ${text}`, shown = full.slice(0, 2 + Math.floor(t * 45))
  c.font = `700 ${size}px ui-monospace, Menlo, monospace`; c.textAlign = 'left'
  const wide = c.measureText(full).width + size * 2.4, x = (w - wide) / 2, y = h * .13
  c.fillStyle = '#16183c'; c.fillRect(x, y, wide, size * 2.4)
  c.fillStyle = '#8ee6a8'; c.fillText(shown + (t % .5 < .28 ? '\u2588' : ''), x + size, y + size * 1.55)
}

interface Rig { t: number; pop: number; squash: number; slack: number; strain: number; stamp: number; label: string; color: number; sway: number; suit?: boolean }

/** A cloud carrying a container with a cat in it. Origin at the middle of the bottom of the box. slack: extra rope. */
function rig(c: C, o: Rig) {
  const top = -192 - o.slack, bob = Math.sin(o.t * 6) * 2
  c.save(); c.translate(0, top); c.rotate(o.sway); c.translate(0, -top)
  c.strokeStyle = o.suit ? '#8a96c8' : '#46557f'; c.lineWidth = 2.5
  c.beginPath(); for (const d of [-1, 1]) { c.moveTo(d * 20, top); c.lineTo(d * 52, -84 * (1 - o.squash)) } c.stroke()
  c.save(); c.scale(1 + o.squash, 1 - o.squash)
  if (o.pop > 0) { c.save(); c.beginPath(); c.rect(-70, -190, 140, 130); c.clip(); c.translate(-6, 30 - o.pop * 64)
    if (o.suit) { c.fillStyle = '#3d4a94'; c.beginPath(); c.arc(6, -68, 31, 0, 7); c.fill() }
    cat(c, { step: 0, moving: false, air: 0, t: o.t, look: Math.sin(o.t * 4) * 2.4 }); if (o.suit) { c.translate(6, -68); helmet(c) } c.restore() }
  container(c, o.label, o.color)
  if (o.stamp > 0) {
    c.save(); c.translate(4, -20); c.rotate(-.16); const k = 3 - o.stamp * 2; c.scale(k, k); c.globalAlpha *= o.stamp
    c.fillStyle = '#fff'; c.fillRect(-46, -14, 92, 27); c.strokeStyle = c.fillStyle = '#c8264f'; c.lineWidth = 3; c.strokeRect(-46, -14, 92, 27)
    c.font = '400 15px Dela, sans-serif'; c.textAlign = 'center'; c.fillText('SHIPPED', 0, 5.5); c.restore()
  }
  c.restore()
  // the cloud: smug, until it has to lift something
  const f = o.strain
  c.translate(f * Math.sin(o.t * 80) * 1.6, top + bob); c.scale(1.25 + f * .1, 1.25 - f * .16); smiler(c, o.t, f)
  c.restore()
}

/** A cloud with a face. f: how hard it's working. */
function smiler(c: C, t: number, f: number) {
  c.save(); c.scale(1.045, 1.07); cloud(c, '#a9cbee', '#a9cbee'); c.restore(); cloud(c, '#fff', '#c9def6')
  c.fillStyle = `rgb(244 130 160/${.45 + f * .5})`; for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 27, 7, 7 + f * 2, 4.5 + f * 2, 0, 0, 7); c.fill() }
  c.strokeStyle = c.fillStyle = '#16264a'; c.lineWidth = 2.6; c.lineCap = c.lineJoin = 'round'
  for (const d of [-1, 1]) {
    c.beginPath()
    if (f > .4) { c.moveTo(d * 19, -8); c.lineTo(d * 11, -3); c.lineTo(d * 19, 1); c.stroke() } else { c.ellipse(d * 15, -3, 3.2, t % 2.9 < .12 ? .6 : 4.6, 0, 0, 7); c.fill() }
  }
  c.beginPath(); if (f > .4) { c.moveTo(-7, 11); c.lineTo(-3, 8); c.lineTo(1, 11); c.lineTo(5, 8); c.lineTo(8, 11) } else c.arc(0, 4, 7, .35, 2.8)
  c.stroke()
  if (f > .4) { c.fillStyle = '#4a9fe8'; for (const d of [-1, 1]) { c.beginPath(); c.arc(d * (58 + (t * 60 % 16)), -26 - (t * 40 % 12), 3.4, 0, 7); c.fill() } }
}

const helmet = (c: C) => {
  c.strokeStyle = '#eef1fb'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 31, 0, 7); c.stroke()
  c.strokeStyle = 'rgb(255 255 255/.75)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 24, 3.5, 4.5); c.stroke()
}

/** Light behind the cat, so a black cat still shows on a dark page. Can't be seen on a white one. */
function glow(c: C, k: number) {
  if (k <= 0) return
  const g = c.createRadialGradient(0, -40, 10, 0, -40, 95)
  g.addColorStop(0, `rgb(255 255 255/${.85 * k})`); g.addColorStop(.45, `rgb(255 255 255/${.5 * k})`); g.addColorStop(1, 'rgb(255 255 255/0)')
  c.fillStyle = g; c.beginPath(); c.arc(0, -40, 95, 0, 7); c.fill()
}

/** A ragged row of cloud along the edge of a page, so it never looks cut off. */
function fringe(c: C, w: number, y: number, seed: number) {
  const n = Math.ceil(w / 75) + 1
  for (const [color, dy] of [['#d6e6fa', 9], ['#fff', 0]] as const) {
    c.fillStyle = color; c.beginPath()
    for (let i = 0; i <= n; i++) { const r = 48 + rand(i + seed) * 34, x = i / n * w; c.moveTo(x + r, y + dy); c.arc(x, y + dy + (rand(i + seed + 9) - .5) * 20, r, 0, 7) }
    c.fill()
  }
}

/** One cat becomes ninety-nine, from the middle outwards. */
function replicas(c: C, t: number, w: number, h: number, s: number) {
  const q = Math.min(s * .62, w / 700), dx = 190 * q, dy = 262 * q, nx = Math.ceil(w / dx / 2) + 1, ny = Math.ceil(h / dy / 2) + 1
  for (let j = -ny; j <= ny; j++) for (let i = -nx; i <= nx; i++) {
    const x = w / 2 + (i + (j & 1) * .5) * dx, y = h * .64 + j * dy, id = i * 31 + j * 57 + 900
    const far = Math.hypot(x - w / 2, y - h * .64)
    if (far < 150 * s || x < -dx || x > w + dx || y < 0 || y > h + dy) continue // the first cat keeps its space
    const k = spring(t - far / Math.hypot(w, h) * 1.15 - rand(id) * .12)
    if (!k) continue
    c.save(); c.translate(x, y + Math.sin(t * 3 + id) * 5); c.scale(q * k, q * k)
    rig(c, { t: t + rand(id) * 9, pop: 1, squash: 0, slack: 0, strain: 0, stamp: 0, label: `cat-${2 + id % 98}`, color: id % 4, sway: Math.sin(t * 4 + id) * .06 }); c.restore()
  }
}

function Trip({ page }: { page: React.RefObject<HTMLDivElement | null> }) {
  const el = useRef<HTMLCanvasElement>(null)
  const navigate = useNavigate(), go = useRef(navigate)
  useEffect(() => { go.current = navigate }) // it changes with every page, and that mustn't end the trip
  const speed = useRef(1) // a click hurries it along

  useEffect(() => {
    let raf = 0
    const root = document.documentElement
    const tidy = () => { const p = page.current; if (p) p.style.cssText = ''; root.style.removeProperty('--dawn'); root.classList.remove('leaving', 'leaving-hole', 'leaving-space', 'leaving-home') }
    const top = () => scrollTo({ top: 0, behavior: 'instant' })
    const stop = () => { cancelAnimationFrame(raf); raf = 0; tidy(); if (stage.world) stage.world.away = false; if (el.current) el.current.style.display = 'none' }
    onTravel((kind, from) => {
      if (raf) return
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { go.current(ROADS[kind]); if (kind === 'home') { stage.world?.restart(); top() } return }
      const cv = el.current!, c = cv.getContext('2d')!, d = Math.min(devicePixelRatio || 1, 1.5), w = root.clientWidth, h = innerHeight
      const scene = SCENES[kind], suit = page.current!.classList.contains('on-from-scratch')
      const spot = from ?? { x: w / 2, y: h * (suit ? .76 : .82), size: 1, suit }, swap = scene.swap ?? scene.arrive
      cv.style.display = 'block'; cv.width = w * d; cv.height = h * d
      root.classList.add('leaving'); if (kind !== 'cloud') root.classList.add(`leaving-${kind}`); else if (suit) root.classList.add('leaving-space')
      let t = 0, last = performance.now(), there = false, neat = false, placed: typeof stage.world = null
      speed.current = 1
      const frame = (now: number) => {
        t += Math.min(.05, (now - last) / 1000) * speed.current; last = now
        if (t >= swap && !there) { there = true; go.current(ROADS[kind]); if (kind === 'home') top() }
        if (t >= scene.arrive && !neat) { neat = true; tidy() }
        if (kind === 'home' && there && stage.world && stage.world !== placed) { placed = stage.world; placed.restart(); placed.away = true }
        if (t >= scene.end) { stop(); return }
        c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h)
        scene.draw(c, t, w, h, spot, page.current!)
        raf = requestAnimationFrame(frame)
      }
      raf = requestAnimationFrame(frame)
    })
    addEventListener('popstate', stop) // the back button calls it off
    return () => { onTravel(null); removeEventListener('popstate', stop); stop() }
  }, [page])

  return <canvas className="trip" ref={el} aria-hidden="true" onPointerDown={() => { speed.current = 3 }} />
}

export default Trip
