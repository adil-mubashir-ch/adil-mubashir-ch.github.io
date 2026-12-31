// The ways in to the robot and tiny AI pages: a claw machine, and a page squeezed onto a chip.
import { clamp, glow, onScreen, rand, span, spring, type Scene } from './ease'
import { astronaut, box, cat, dot, line, type C, type Pen } from './props'
import type { Spot } from './travel'

const big = (h: number) => h / 900 * 1.5
const mix = (a: number, b: number, k: number) => a + (b - a) * k
const who = (c: C, from: Spot, t: number, moving: boolean) => {
  if (from.suit) { c.save(); c.translate(0, -34); astronaut(c, t); c.restore() } else cat(c, { step: t * 16, moving, air: moving ? 99 : 0, t: 1, look: 0 })
}

/** One half of a workshop door. way: -1 left, 1 right. gone: how far it has slid away, 0 to 1. */
function shutter(c: C, w: number, h: number, way: number, gone: number, word: string) {
  const half = w / 2 + 1, x = way < 0 ? -gone * half : w / 2 - 1 + gone * half
  c.save(); c.beginPath(); c.rect(x, 0, half, h); c.clip(); c.translate(x, 0)
  c.fillStyle = '#f9d45c'; c.fillRect(0, 0, half, h)
  c.fillStyle = 'rgb(22 38 74/.08)'; for (let y = 0; y < h; y += 46) c.fillRect(0, y, half, 4)
  const edge = Math.min(54, w * .07), ex = way < 0 ? half - edge : 0
  c.save(); c.beginPath(); c.rect(ex, 0, edge, h); c.clip(); c.fillStyle = '#16264a'; c.fillRect(ex, 0, edge, h); c.fillStyle = '#fff'
  for (let y = -edge; y < h + edge * 2; y += edge * 1.5) { c.beginPath(); c.moveTo(ex, y); c.lineTo(ex + edge, y - edge); c.lineTo(ex + edge, y - edge * .3); c.lineTo(ex, y + edge * .7); c.fill() }
  c.restore()
  c.fillStyle = '#16264a'; c.font = `400 ${Math.min(h * .13, w * .068)}px Dela, sans-serif`; c.textAlign = way < 0 ? 'right' : 'left'
  c.fillText(word, way < 0 ? half - edge * 1.5 : edge * 1.5, h * .86); c.restore()
}

/** A three-fingered claw. Origin where the fingers meet. shut: 0 open, 1 closed. */
function claw(c: C, s: number, up: number, shut: number) {
  const p: Pen = { c, ink: false }
  c.save(); c.scale(s, s)
  c.beginPath(); c.moveTo(0, -up / s); c.lineTo(0, -40); line(p, '#46557f', 6)
  for (const d of [-1, 1]) {
    c.save(); c.translate(d * 16, -24); c.rotate(-d * (1 - shut) * .62)
    c.beginPath(); c.moveTo(0, 0); c.lineTo(d * 26, 24); c.lineTo(d * 6, 58); line(p, '#8a96b4', 9); dot(p, d * 26, 24, 7, '#46557f'); c.restore()
  }
  box(p, -30, -56, 60, 38, 10, '#e4628c'); box(p, -30, -56, 60, 12, 6, '#f08fae'); dot(p, 0, -32, 6, '#f9d45c'); c.restore()
}

/** A chip lying flat, seen from above. hole: leave the middle open. */
function flat(c: C, x: number, y: number, w: number, h: number, edge: number, hole: boolean) {
  const X = x - w / 2 - edge, Y = y - h / 2 - edge, W = w + edge * 2, H = h + edge * 2, n = 8
  c.fillStyle = '#e3c46a'
  for (let i = 0; i < n; i++) {
    const px = X + W * (i + .5) / n, py = Y + H * (i + .5) / n, a = W / n * .4, b = H / n * .4
    for (const q of [Y - edge * .7, Y + H - edge * .3]) c.fillRect(px - a / 2, q, a, edge)
    for (const q of [X - edge * .7, X + W - edge * .3]) c.fillRect(q, py - b / 2, edge, b)
  }
  c.fillStyle = '#171b26'; c.beginPath(); c.roundRect(X, Y, W, H, edge * .35); if (hole) c.rect(x - w / 2, y - h / 2, w, h); c.fill('evenodd')
}

/** A chip on legs, with a face. Origin at its feet. */
export function chip(c: C, step: number, moving: boolean) {
  const p: Pen = { c, ink: false }, bob = moving ? Math.abs(Math.sin(step)) * 4 : 0
  for (const [i, x] of [-26, -9, 9, 26].entries()) { const a = moving ? Math.sin(step + i * 1.7) * 9 : 0; c.beginPath(); c.moveTo(x, -26 - bob); c.lineTo(x + a, -2); line(p, '#d8b552', 6) }
  c.save(); c.translate(0, -bob)
  for (const x of [-24, -8, 8, 24]) box(p, x - 3, -92, 6, 12, 1, '#d8b552')
  box(p, -40, -84, 80, 62, 7, '#1d2433'); dot(p, -29, -73, 3.5, '#5fe3a1')
  for (const d of [-1, 1]) dot(p, 6 + d * 13, -56, 5.5, '#fff'); for (const d of [-1, 1]) dot(p, 8 + d * 13, -56, 2.6, '#16264a')
  c.beginPath(); c.arc(7, -46, 6, .3, 2.84); line(p, '#fff', 2.6); c.restore()
}

export const LAB: Record<'robots' | 'edge', Scene> = {
  // a claw comes down for the cat, and the workshop doors shut behind it
  robots: {
    arrive: 1.72, end: 2.75,
    draw(c, t, w, h, from) {
      const s = mix(from.size, big(h), span(t, .75, 1.4)), shut = span(t, .56, .7), lift = span(t, .74, 1.45), drop = clamp((t - 2.16) / .42)
      const closed = span(t, .95, 1.5), open = span(t, 1.84, 2.55), gone = t < this.arrive ? 1 - closed : open
      if (gone < 1) { shutter(c, w, h, -1, gone, 'ROBOT'); shutter(c, w, h, 1, gone, 'SCHOOL') }
      const x = mix(from.x, w / 2, lift), hold = 92 * s, rest = h * .5
      const grab = from.y - hold, down = span(t, .02, .54)
      const y = t < .74 ? mix(-80 * s, grab, down) : mix(grab, rest, lift)
      const swing = Math.sin((t - .74) * 7) * .3 * span(t, .74, .95) * Math.exp(-Math.max(0, t - 1.1) * 1.4)
      const back = span(t, 2.24, 2.7) * (rest + 160 * s), loose = span(t, 2.1, 2.2)
      // the cat, and what's left of it once it's let go
      c.save()
      if (t < .74) { c.translate(from.x, from.y); c.scale(from.size, from.size); if (!from.suit) glow(c, 1); who(c, from, t, false) }
      else {
        c.translate(x, y - 400); c.rotate(swing); c.translate(0, 400 + hold + drop * drop * h * .9); c.scale(s, s); if (!from.suit) glow(c, 1 - closed)
        if (t < 2.16) { c.translate(-6, 0); who(c, from, t, false) } else { c.translate(0, -34); c.rotate(drop * 5); c.translate(0, 34); who(c, from, t, true) }
      }
      c.restore()
      c.save(); if (t > .74) { c.translate(x, y - 400); c.rotate(swing); c.translate(0, 400 - back) } else c.translate(x, y)
      claw(c, s, y + 900, shut * (1 - loose)); c.restore()
    },
  },

  // the page is packed onto a chip, the chip wakes up, and we go inside it
  edge: {
    arrive: 2.05, end: 2.5,
    draw(c, t, w, h, from, page) {
      const x = w / 2, y = h * .54, side = Math.min(w, h) * .24, pack = span(t, .12, .95), k = Math.max(side / w, mix(1, side / w, pack)), tall = mix(h, side, pack)
      const dive = clamp((t - 1.55) / .5) ** 3, zoom = 1 + dive * Math.max(w, h) / side * 1.6
      if (t < this.arrive) {
        page.style.transformOrigin = `${x}px ${h / 2 + scrollY}px`
        page.style.transform = `translateY(${(y - h / 2) * pack}px) scale(${k},${tall / h})`
        page.style.clipPath = onScreen(h); page.style.visibility = t > 1.3 ? 'hidden' : ''
      }
      c.globalAlpha = t < this.arrive ? 1 : 1 - span(t, this.arrive, this.end)
      const hit = t > .95 ? Math.exp(-(t - .95) * 11) : 0, live = span(t, 1, 1.25)
      // tracks across the board, with something running along them once it's on
      if (pack > .3 && dive < 1) {
        c.lineCap = c.lineJoin = 'round'
        for (let i = 0; i < 28; i++) {
          const q = i % 4, off = (Math.floor(i / 4) - 3) * side * .17, reach = Math.max(w, h) * .75, turn = side * (.9 + rand(i) * 1.1), bend = off * (2.2 + rand(i + 9))
          c.save(); c.translate(x, y); c.scale(zoom, zoom); c.rotate(q * Math.PI / 2); c.beginPath(); c.moveTo(side * .5, off); c.lineTo(turn, off); c.lineTo(turn + Math.abs(bend - off), bend); c.lineTo(reach, bend)
          c.globalAlpha = span(pack, .3, 1) * .8; c.strokeStyle = '#2c8a63'; c.lineWidth = 4; c.stroke()
          if (live) { c.globalAlpha = live; c.strokeStyle = i % 3 ? '#8cf5bd' : '#ffe07a'; c.setLineDash([side * .22, reach * 2]); c.lineDashOffset = -((t - 1 + rand(i + 3) * .25) * reach * 1.6); c.stroke(); c.setLineDash([]) }
          c.restore()
        }
        c.globalAlpha = 1
      }
      if (t > this.arrive) { c.fillStyle = '#171b26'; c.fillRect(0, 0, w, h); c.globalAlpha = 1; return }
      const grow = spring(t - .5), lid = span(t, 1.08, 1.28)
      c.save(); c.translate(x, y); c.scale(zoom * (1 + hit * .1), zoom * (1 - hit * .1)); c.translate(-x, -y)
      if (grow > 0) flat(c, x, y, w * k, tall, side * .2 * Math.min(1.1, grow), lid < 1)
      if (lid) { c.globalAlpha = lid; c.fillStyle = '#171b26'; c.fillRect(x - side / 2 - 1, y - side / 2 - 1, side + 2, side + 2); c.fillStyle = '#eef6f0'; c.font = `700 ${side * .15}px ui-monospace, Menlo, monospace`; c.textAlign = 'center'; c.fillText('BUJI-S3', x, y + side * .02); c.font = `500 ${side * .1}px ui-monospace, Menlo, monospace`; c.fillText('1 cat, 2 bits', x, y + side * .2); c.globalAlpha = 1 }
      if (live) { const p: Pen = { c, ink: false }; c.globalAlpha = live * .35; dot(p, x - side * .52, y - side * .52, side * .09, '#5fe3a1'); c.globalAlpha = live; dot(p, x - side * .52, y - side * .52, side * .04, '#b9ffd9') }
      c.restore()
      // the cat hops on, then gets packed too
      const jump = clamp(t / .95), s = mix(from.size, side / 190, jump), gulp = clamp((t - 1.3) / .24), top = y - side * .62
      if (gulp < 1) {
        c.save(); c.translate(mix(from.x, x, jump), mix(from.y, top, jump) - Math.sin(jump * Math.PI) * h * .16 + gulp * side * .6); c.scale(s * (1 - gulp), s * (1 - gulp) * (1 - hit * .3)); if (!from.suit) glow(c, 1)
        if (jump < 1) { c.translate(0, -34); c.rotate(jump * 6.283); c.translate(0, 34) } else c.rotate(gulp * 6)
        who(c, from, t, jump < 1); c.restore()
      }
    },
  },
}

