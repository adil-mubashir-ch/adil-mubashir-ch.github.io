// Everything standing on the ground. Each thing is drawn twice: once as pencil on
// paper and once in colour, so the colour can be brushed in over the pencil.
export type C = CanvasRenderingContext2D
export interface Pen { c: C; ink: boolean }

const PENCIL = '#46557f'
const PAPER = '#fafbfd'

export function fill(p: Pen, color: string, w = 2) {
  p.c.fillStyle = p.ink ? PAPER : color
  p.c.fill()
  if (p.ink) { p.c.strokeStyle = PENCIL; p.c.lineWidth = w; p.c.stroke() }
}
export function line(p: Pen, color: string, w: number) {
  p.c.lineCap = 'round'; p.c.lineJoin = 'round'
  if (p.ink) {
    p.c.strokeStyle = PENCIL; p.c.lineWidth = w > 5 ? w : Math.min(w, 2); p.c.stroke()
    if (w > 5) { p.c.strokeStyle = PAPER; p.c.lineWidth = w - 3.5; p.c.stroke() }
  } else { p.c.strokeStyle = color; p.c.lineWidth = w; p.c.stroke() }
}
export function box(p: Pen, x: number, y: number, w: number, h: number, r: number, color: string) {
  p.c.beginPath(); p.c.roundRect(x, y, w, h, r); fill(p, color)
}
export function dot(p: Pen, x: number, y: number, r: number, color: string) {
  p.c.beginPath(); p.c.arc(x, y, r, 0, 7); fill(p, color)
}
export function path(p: Pen, d: string, color: string) {
  const q = new Path2D(d)
  p.c.fillStyle = p.ink ? PAPER : color; p.c.fill(q)
  if (p.ink) { p.c.strokeStyle = PENCIL; p.c.lineWidth = 2; p.c.stroke(q) }
}

/** t: seconds. n: how many times the visitor pressed. k: 1 just after a press, falling to 0. */
export interface PropState { t: number; n: number; k: number }
type Prop = (p: Pen, s: PropState, imgs: HTMLImageElement[]) => void

const BLUES = ['#2f7fd1', '#4a9fe8', '#8fc7f5', '#d9a6dd']

// A press that squeezes a network. The block gets smaller with the bit depth.
const press: Prop = (p, { n, k }) => {
  const size = [1, .72, .5, .3][n % 4]
  const down = Math.sin(k * Math.PI) * 26
  box(p, -96, -26, 192, 26, 6, '#1b2a55')
  box(p, -92, -268, 16, 244, 4, '#33497f'); box(p, 76, -268, 16, 244, 4, '#33497f')
  box(p, -104, -286, 208, 26, 6, '#1b2a55')
  const s = 118 * size, cell = s / 4, top = -26 - s
  const plate = top - 18 + (k > 0 ? 4 : 0)
  box(p, -8, -262, 16, Math.max(8, plate + 262 - down), 3, '#bcc7dd')
  box(p, -70, plate - down, 140, 16, 5, '#f5c22f')
  for (let i = 0; i < 16; i++) box(p, -s / 2 + (i % 4) * cell + 1, top + (i >> 2) * cell + 1, cell - 2, cell - 2, 3 * size + 1, n % 4 === 3 ? '#f5c22f' : BLUES[(i * 7 + (i >> 2)) % 4])
  if (!p.ink) {
    p.c.fillStyle = '#fff'; p.c.font = '700 15px Zen, sans-serif'; p.c.textAlign = 'center'
    p.c.fillText(['32-bit', '8-bit', '4-bit', '2-bit'][n % 4], 0, -8)
  }
}

export const dog: Prop = (p, { t, k }) => {
  const c = p.c, up = Math.sin(k * Math.PI) * 120, trot = k > 0 ? 0 : t * 5
  c.save(); c.translate(Math.sin(t * .6) * 26, -up); c.scale(1.35, 1.35)
  c.translate(0, -60); c.rotate(-k * Math.PI * 2 * (k > 0 ? 1 : 0)); c.translate(0, 60)
  const leg = (x: number, ph: number, col: string) => {
    const s = Math.sin(trot + ph) * 9
    c.beginPath(); c.moveTo(x, -56); c.lineTo(x - 11 + s * .4, -28); c.lineTo(x + s, -5); line(p, col, 9)
  }
  leg(-34, 0, '#33497f'); leg(44, 3.1, '#33497f')
  c.beginPath(); c.moveTo(-52, -74); c.quadraticCurveTo(-70, -84, -70 + Math.sin(t * 9) * 5, -104); line(p, '#bcc7dd', 7)
  box(p, -56, -84, 112, 34, 13, '#e8edf6')
  leg(-46, 3.1, '#16264a'); leg(32, 0, '#16264a')
  box(p, 46, -106, 38, 31, 9, '#e8edf6'); box(p, 66, -98, 18, 13, 4, '#16264a')
  for (const x of [-26, -14, -2, 10]) box(p, x, -92, 5, 9, 1, '#c9922a')
  box(p, -34, -114, 58, 24, 4, '#16264a'); box(p, -27, -108, 22, 12, 2, '#8fa3cf')
  dot(p, 12, -102, 4, Math.sin(t * 6) > 0 ? '#ff6f9c' : '#7c2c48')
  c.restore()
}

const flop: Prop = (p, s) => {
  const c = p.c, { t } = s
  // campfire
  c.save(); c.translate(118, 0)
  const f = 1 + Math.sin(t * 11) * .06 + Math.sin(t * 17) * .04
  c.save(); c.scale(1, f)
  path(p, 'M0-92C30-62 40-40 34-20 28-4-28-4-34-20-40-42-16-52 0-92Z', '#ff6a2b')
  path(p, 'M2-54C18-36 20-24 16-15 10-8-12-8-16-16-18-30-6-36 2-54Z', '#ffcf55')
  c.restore()
  c.beginPath(); c.moveTo(-42, -4); c.lineTo(42, -16); line(p, '#8a4c25', 13)
  c.beginPath(); c.moveTo(-42, -16); c.lineTo(42, -4); line(p, '#a35d30', 13)
  c.restore()
  floppy(p, s)
}

export const floppy = (p: Pen, { t, n, k }: PropState) => {
  const c = p.c, full = n % 5
  const sq = 1 + Math.sin(t * 2.4) * .012 + Math.sin(k * Math.PI) * .09
  c.save(); c.translate(-20, 0); c.scale(2 - sq, sq)
  c.beginPath(); c.moveTo(-34, -28); c.lineTo(-34, -4); c.lineTo(-44, -4); c.moveTo(34, -28); c.lineTo(34, -4); c.lineTo(44, -4); line(p, '#1b1a2c', 11)
  c.beginPath(); c.moveTo(-68, -92); c.lineTo(-94, -62); line(p, '#1b1a2c', 7)
  c.beginPath(); c.moveTo(68, -92); c.lineTo(104, -100); line(p, '#1b1a2c', 7)
  dot(p, -96, -58, 9, '#fff'); dot(p, 106, -100, 9, '#fff')
  c.beginPath(); c.moveTo(100, -98); c.lineTo(134, -118); line(p, '#a35d30', 5); box(p, 128, -134, 20, 18, 5, '#fff3dc')
  path(p, 'M-68-184H52L70-166V-28Q70-22 64-22H-64Q-70-22-70-28V-178Q-70-184-68-184Z', '#1b1a2c')
  path(p, 'M-62-176H49L62-163V-30H-62Z', '#17b0a0')
  box(p, -36, -176, 72, 44, 4, '#dfe3ea'); box(p, 6, -170, 17, 32, 3, '#0e8377')
  box(p, -46, -118, 92, 80, 6, '#fff6e4')
  p.c.save(); p.c.beginPath(); p.c.roundRect(-46, -118, 92, 80, 6); p.c.clip()
  const h = full * 20; if (h) box(p, -46, -38 - h, 92, h, 0, '#ffb98c')
  box(p, -46, -118, 92, 10, 0, '#ff8a3c'); p.c.restore()
  const blink = t % 4 < .14 ? .1 : 1
  for (const x of [-19, 19]) { c.save(); c.translate(x, -84); c.scale(1, blink); dot(p, 0, 0, 12, '#fff'); dot(p, 1, 0, 5.5, '#1b1a2c'); c.restore() }
  c.beginPath()
  if (k > .1) c.ellipse(0, -58, 9, 9, 0, 0, 7); else c.arc(0, -66, 10, .3, Math.PI - .3)
  if (k > .1) fill(p, '#1b1a2c'); else line(p, '#1b1a2c', 4)
  c.restore()
}

const easel: Prop = (p, { n, k }, imgs) => {
  const c = p.c
  c.beginPath(); c.moveTo(-62, 0); c.lineTo(-6, -330); c.moveTo(62, 0); c.lineTo(6, -330); c.moveTo(0, -300); c.lineTo(0, -10); line(p, '#9a6236', 11)
  box(p, -96, -82, 192, 13, 3, '#7c4c28')
  c.save(); c.translate(0, -190); c.rotate(Math.sin(k * 9) * k * .05); c.scale(Math.max(.02, Math.abs(Math.cos(k * Math.PI))), 1)
  box(p, -88, -108, 176, 216, 2, '#fff')
  const im = imgs[n % imgs.length]
  if (!p.ink && im?.naturalWidth) {
    const w = 160, h = 200, r = Math.max(w / im.naturalWidth, h / im.naturalHeight)
    c.drawImage(im, (im.naturalWidth - w / r) / 2, (im.naturalHeight - h / r) / 2, w / r, h / r, -80, -100, w, h)
  } else { c.beginPath(); c.moveTo(-70, 60); c.quadraticCurveTo(-20, 0, 10, 40); c.quadraticCurveTo(40, 0, 74, 50); line(p, '#8fa3cf', 3) }
  c.restore()
  for (const [i, col] of ['#e4628c', '#f5c22f', '#14ade8'].entries()) { box(p, 122 + i * 27, -26, 23, 26, 3, '#eef2f8'); box(p, 122 + i * 27, -30, 23, 11, 3, col) }
}

const pi: Prop = (p, { t, n }) => {
  const c = p.c, fast = n % 2 === 1, rate = fast ? 9.6 : 4.9
  box(p, -128, -56, 256, 14, 4, '#7c4c28'); box(p, -112, -44, 14, 44, 2, '#5f3a1f'); box(p, 98, -44, 14, 44, 2, '#5f3a1f')
  // screen, printing words as fast as the Pi can make them
  box(p, -104, -226, 150, 128, 8, '#16264a'); box(p, -36, -98, 14, 42, 0, '#33497f'); box(p, -62, -62, 66, 7, 3, '#33497f')
  const words = Math.floor(t * rate) % 34
  for (let i = 0; i < words; i++) {
    const w = 12 + (i * 13) % 17
    box(p, -94 + (i % 5) * 27, -214 + Math.floor(i / 5) * 16, Math.min(w, 23), 8, 3, fast ? '#8df0b4' : '#8fc7f5')
  }
  c.save(); c.translate(82, -58)
  box(p, -30, -14, 74, 13, 2, '#1d8a55'); box(p, -8, -24, 22, 11, 2, '#22252e'); box(p, 34, -23, 13, 10, 2, '#c3cad8')
  dot(p, -21, -17, 4, Math.sin(t * rate * 3) > 0 ? '#9cff8a' : '#2c6b3a')
  c.restore()
  c.beginPath(); c.moveTo(52, -66); c.quadraticCurveTo(46, -130, 40, -120); line(p, '#16264a', 4)
}

const mail: Prop = (p, { t, n }) => {
  const c = p.c, open = n % 2 === 1
  box(p, -9, -120, 18, 120, 3, '#6b4a3a')
  if (open) {
    c.save(); c.translate(-60, -196 + Math.sin(t * 2.2) * 9); c.rotate(-.16)
    box(p, -40, -26, 80, 52, 4, '#fff'); c.beginPath(); c.moveTo(-38, -24); c.lineTo(0, 6); c.lineTo(38, -24); line(p, '#7a63c7', 3); c.restore()
  }
  path(p, 'M-66-116V-160Q-66-192-34-192H62V-116Z', '#e4628c')
  path(p, 'M-66-116V-160Q-66-192-34-192-2-192-2-160V-116Z', open ? '#3a1730' : '#c2446e')
  c.save(); c.translate(34, -176); c.rotate(open ? 0 : 1.57); box(p, -4, -34, 8, 40, 2, '#ffcf33'); box(p, -4, -36, 28, 18, 2, '#ffcf33'); c.restore()
}

// A signpost with an arm for each thing I'm learning. A press spins it.
const sign: Prop = (p, { t, k }) => {
  const c = p.c, flip = Math.cos(k * Math.PI * 4)
  box(p, -8, -286, 16, 286, 4, '#7c4c28'); dot(p, 0, -290, 13, '#ffcf33')
  const arm = (y: number, way: number, color: string, word: string, ink: string) => {
    c.save(); c.translate(0, y); c.scale(way * (Math.abs(flip) < .06 ? .06 : flip), 1); c.rotate(-.05)
    path(p, 'M-34-26H104L132 0 104 26H-34Z', color)
    c.restore()
    if (!p.ink && k < .05) { c.save(); c.translate(way * 44, y - way * 2); c.rotate(-.05 * way); c.fillStyle = ink; c.font = '700 25px Zen, sans-serif'; c.textAlign = 'center'; c.fillText(word, 0, 9); c.restore() }
  }
  arm(-242, -1, '#16183c', 'C++', '#fff'); arm(-184, 1, '#fff', 'Cloud', '#16264a'); arm(-126, -1, '#f9d45c', 'Robots', '#16264a'); arm(-68, 1, '#14614a', 'Tiny AI', '#fff')
  // a small sample of each
  c.save(); c.translate(-104, -318 + Math.sin(t * 1.4) * 5); c.rotate(-.25)
  c.save(); c.scale(1, .3); c.beginPath(); c.arc(0, 0, 40, 0, 7); line(p, '#ffb25a', 11); c.restore()
  dot(p, 0, 0, 19, '#0b0d1f'); c.beginPath(); c.ellipse(0, 0, 40, 12, 0, .3, 2.84); line(p, '#ffd9a0', 6); c.restore()
  c.save(); c.translate(106 + Math.sin(t * .8) * 8, -232); c.scale(.62, .62); cloud(c, p.ink ? PAPER : '#fff', p.ink ? '#dfe5f2' : '#d6e6fa'); c.restore()
}

export const PROPS: Prop[] = [press, dog, flop, easel, pi, sign, mail]

/** A cloud about 140 wide, middle at the origin. */
export function cloud(c: C, color: string, shade: string) {
  for (const [col, dy] of [[shade, 7], [color, 0]] as const) {
    c.fillStyle = col; c.beginPath()
    for (const [x, y, r] of [[-46, 4, 24], [-18, -14, 30], [20, -10, 27], [48, 6, 22], [0, 10, 26]]) { c.moveTo(x + r, y + dy); c.arc(x, y + dy, r, 0, 7) }
    c.fill()
  }
}

const PAINT = [['#0f6fb8', '#1d8fe0'], ['#b53a66', '#e4628c'], ['#c97a12', '#f5a02f'], ['#2f7d55', '#4fae7c']]
/** The shipping container. Origin at the middle of its bottom edge. */
export function container(c: C, label: string, color: number) {
  const p: Pen = { c, ink: false }, [edge, side] = PAINT[color]
  box(p, -66, -84, 132, 84, 3, edge); box(p, -61, -79, 122, 74, 2, side)
  c.fillStyle = 'rgb(9 30 60/.22)'; for (let x = -56; x < 58; x += 12) c.fillRect(x, -79, 5, 74)
  box(p, -48, -70, 96, 32, 3, '#fff'); c.fillStyle = '#16264a'; c.font = '700 14.5px ui-monospace, Menlo, monospace'; c.textAlign = 'center'; c.fillText(label, 0, -49)
}

/** The cat in a spacesuit, floating. Origin in the middle of the body. */
export function astronaut(c: C, t: number) {
  const p: Pen = { c, ink: false }, a = Math.sin(t * 1.3) * 4, b = Math.cos(t * 1.1) * 4
  c.beginPath(); c.moveTo(-24, 4); c.bezierCurveTo(-46, 8, -50, -10 + a, -62, -14 + a); line(p, '#8a96c8', 6)
  box(p, -22, -24, 40, 18, 7, '#9aa6d6')
  for (const [x, dx, w] of [[-18, -8, a], [-8, -2, b], [12, 6, -a], [20, 12, -b]]) { c.beginPath(); c.moveTo(x, 8); c.lineTo(x + dx + w * .6, 25 + w * .4); line(p, '#eef1fb', 10); dot(p, x + dx + w * .6, 27 + w * .4, 5.5, '#f9d45c') }
  c.beginPath(); c.ellipse(0, 0, 32, 16, 0, 0, 7); fill(p, '#eef1fb'); box(p, -6, -5, 14, 9, 2, '#e4628c')
  c.save(); c.translate(34, -18); dot(p, 0, 0, 27, '#3d4a94')
  path(p, 'M-15-2L-14-22-4-13Z', '#14182b'); path(p, 'M15-2L14-22 4-13Z', '#14182b')
  c.beginPath(); c.ellipse(0, 1, 16.5, 14, 0, 0, 7); fill(p, '#14182b')
  for (const d of [-6.4, 6.4]) { c.save(); c.translate(d, 0); c.scale(1, t % 4.1 < .13 ? .12 : 1); dot(p, 0, 0, 4, '#ffd94a'); c.beginPath(); c.ellipse(.8, 0, 1.4, 3.1, 0, 0, 7); c.fillStyle = '#14182b'; c.fill(); c.restore() }
  dot(p, 1, 7, 1.7, '#e98aa6')
  c.beginPath(); c.arc(0, 0, 27, 0, 7); c.strokeStyle = '#eef1fb'; c.lineWidth = 4; c.stroke()
  c.beginPath(); c.arc(0, 0, 20, 3.5, 4.5); c.strokeStyle = 'rgb(255 255 255/.7)'; c.lineWidth = 3; c.stroke()
  c.restore()
}

/** The cat from the sunflower painting. Origin at the feet, facing right. */
export function cat(c: C, o: { step: number; moving: boolean; air: number; t: number; look: number }) {
  const { step, moving, air, t } = o, p: Pen = { c, ink: false }, k = '#14182b'
  const sit = !moving && air < 1
  const blink = t % 3.7 < .13 ? .12 : 1
  const eyes = (x: number, y: number) => {
    for (const d of [-7.5, 7.5]) { c.save(); c.translate(x + d, y); c.scale(1, blink); dot(p, 0, 0, 4.6, '#ffd94a'); c.beginPath(); c.ellipse(1 + o.look, 0, 1.6, 3.6, 0, 0, 7); c.fillStyle = k; c.fill(); c.restore() }
  }
  const head = (x: number, y: number) => {
    path(p, `M${x - 19} ${y - 4}L${x - 18} ${y - 28}L${x - 5} ${y - 16}Z`, k); path(p, `M${x + 19} ${y - 4}L${x + 18} ${y - 28}L${x + 5} ${y - 16}Z`, k)
    c.beginPath(); c.ellipse(x, y, 20, 17, 0, 0, 7); fill(p, k); eyes(x, y - 1); dot(p, x + 1, y + 7, 1.9, '#e98aa6')
  }
  c.save()
  if (sit) {
    c.beginPath(); c.moveTo(-14, -8); c.bezierCurveTo(-44, -4, -48, -30, -38 + Math.sin(t * 1.8) * 7, -40); line(p, k, 8)
    path(p, 'M-24 0C-30-28-12-52 4-52 18-52 20-30 19 0Z', k)
    head(6, -64 + Math.sin(t * 1.8) * .8)
  } else {
    const s = air > 1 ? .9 : Math.sin(step)
    c.translate(0, air > 1 ? 0 : -Math.abs(Math.cos(step)) * 3)
    const leg = (x: number, a: number) => { c.beginPath(); c.moveTo(x, -22); c.lineTo(x + a * 13, -2); line(p, k, 8) }
    leg(-22, s); leg(16, -s); leg(-15, -s); leg(23, s)
    c.beginPath(); c.moveTo(-28, -34); c.bezierCurveTo(-46, -36, -48, -56, -54 + Math.sin(t * 5) * 5, -66); line(p, k, 8)
    c.beginPath(); c.ellipse(0, -31, 33, 14.5, 0, 0, 7); fill(p, k)
    head(33, -48)
  }
  c.restore()
}
