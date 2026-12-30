// Small things every trip uses.
import type { C } from './props'
import type { Spot } from './travel'

export const clamp = (v: number) => Math.max(0, Math.min(1, v))
/** How far through [a, b] we are, eased at both ends. */
export const span = (t: number, a: number, b: number) => { const k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k) }
export const rand = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v) }
/** Cuts a page down to the part you can see, so moving it doesn't scroll in the rest. */
export const onScreen = (h: number) => `inset(${scrollY}px 0 calc(100% - ${scrollY + h}px) 0)`

/** Each scene draws itself at time t (seconds) and moves the page behind it. */
// swap: when the new page replaces the old one, if that's before arrive.
export interface Scene { swap?: number; arrive: number; end: number; draw: (c: C, t: number, w: number, h: number, from: Spot, page: HTMLElement) => void }

/** Dust kicked up by a landing. left: 1 down to 0. */
export function puff(c: C, x: number, y: number, s: number, left: number) {
  if (left <= 0) return
  const k = 1 - left; c.globalAlpha = left; c.fillStyle = '#fff'
  for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(x + (i % 2 ? 1 : -1) * (60 + rand(i) * 30 + k * 90) * s, y - (6 + rand(i + 4) * 22 * k) * s, (9 + rand(i + 7) * 13) * s * (.6 + k * .6), 0, 7); c.fill() }
  c.globalAlpha = 1
}

/** 0 to 1 with a bounce past the end. */
export const spring = (t: number) => (t <= 0 ? 0 : 1 - Math.exp(-t * 9) * Math.cos(t * 17))

/** Light behind the cat, so a black cat still shows on a dark page. Can't be seen on a white one. */
export function glow(c: C, k: number) {
  if (k <= 0) return
  const g = c.createRadialGradient(0, -40, 10, 0, -40, 95)
  g.addColorStop(0, `rgb(255 255 255/${.85 * k})`); g.addColorStop(.45, `rgb(255 255 255/${.5 * k})`); g.addColorStop(1, 'rgb(255 255 255/0)')
  c.fillStyle = g; c.beginPath(); c.arc(0, -40, 95, 0, 7); c.fill()
}
