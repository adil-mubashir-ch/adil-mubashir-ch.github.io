import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { Swatches } from '../components/Bits'
import { LINKS } from '../data/links'
import { World, type View } from './engine'
import { Door } from './Door'
import { STOPS } from './stops'
import { stage } from './travel'

// The card you're leaving shrinks down into its tag on the line at the bottom.
function fold(card: HTMLElement | null, next: number) {
  const i = Number(card?.dataset.stop)
  const slot = document.querySelectorAll('.tags button')[i]
  if (!card || !slot || i === next || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const a = card.getBoundingClientRect(), b = slot.getBoundingClientRect()
  const ghost = card.cloneNode(true) as HTMLElement
  ghost.inert = true
  ghost.classList.add('ghost')
  Object.assign(ghost.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px` })
  document.querySelector('.walk')!.append(ghost)
  ghost.animate(
    [{ transform: 'none', opacity: 1 }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width / a.width})`, opacity: .2 }],
    { duration: 480, easing: 'cubic-bezier(.5,0,.3,1)' },
  ).onfinish = () => ghost.remove()
}

/** at: the stop to open on, by id. */
function Walk({ at }: { at?: string }) {
  const hero = useRef<HTMLElement>(null)
  const el = useRef<HTMLCanvasElement>(null)
  const title = useRef<HTMLDivElement>(null)
  const world = useRef<World | null>(null)
  const [calm] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const down = useRef<{ x: number; y: number } | null>(null)
  const [view, setView] = useState<View>({ at: -1, moved: false, painted: STOPS.map(() => false), tour: false, ahead: true })
  const motto = useRef<HTMLButtonElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const [last, setLast] = useState(-1)
  const [said, setSaid] = useState<string | null>(null)

  useEffect(() => {
    let shown = -1
    const w = new World(el.current!, (v) => {
      if (v.at !== shown) { fold(card.current, v.at); setSaid(null); shown = v.at }
      setView(v); if (v.at >= 0) setLast(v.at)
    }, (walked, night) => {
      const t = title.current; if (!t) return
      const fade = Math.max(0, Math.min(1, 1 - walked / 200))
      t.style.transform = `translateX(${-walked}px)`
      t.style.opacity = `${fade}`
      t.style.visibility = fade ? 'visible' : 'hidden'
      motto.current?.classList.toggle('on', fade < .3)
      document.documentElement.classList.toggle('dusk', night)
    })
    // Someone pointing at a card, or tabbing through it, is still busy with it.
    w.busy = () => !!card.current?.matches(matchMedia('(hover: hover)').matches ? ':hover, :has(:focus-visible)' : ':has(:focus-visible)')
    world.current = stage.world = w

    const size = new ResizeObserver(() => w.resize()); size.observe(el.current!)
    // Only take the arrow keys while the painting is on screen, so the page still scrolls normally.
    const busy = (e: KeyboardEvent) => e.metaKey || e.ctrlKey || e.altKey || scrollY > innerHeight * .5 || !!(e.target as HTMLElement).closest?.('input,textarea,dialog')
    const key = (on: boolean) => (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      const side = k === 'arrowleft' || k === 'a' ? 'left' : k === 'arrowright' || k === 'd' ? 'right' : null
      if (side && (!on || !busy(e))) { w.keys[side] = on; if (on) e.preventDefault() }
      if (on && !busy(e) && (k === 'w' || (k === 'arrowup' && scrollY < 4))) w.jump()
    }
    const press = key(true), lift = key(false), drop = () => { w.keys.left = w.keys.right = false }
    addEventListener('keydown', press); addEventListener('keyup', lift); addEventListener('blur', drop)
    return () => { removeEventListener('keydown', press); removeEventListener('keyup', lift); removeEventListener('blur', drop); size.disconnect(); w.destroy(); document.documentElement.classList.remove('dusk'); world.current = stage.world = null }
  }, [])

  useEffect(() => {
    const i = STOPS.findIndex((s) => s.id === at)
    if (i >= 0) world.current?.arrive(i)
  }, [at])

  const leave = () => { const w = world.current; if (!w || calm) return; w.pause(); const from = w.catSpot(); w.away = true; return from }
  const play = (i: number) => {
    const n = world.current!.press(i), lines = STOPS[i].says
    setSaid(lines[(n - 1) % lines.length])
  }
  const spot = (e: PointerEvent) => { const r = el.current!.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const }
  const tap = (e: PointerEvent) => {
    const d = down.current; down.current = null
    if (!d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) return
    const w = world.current!, [x, y] = spot(e), hit = w.hit(x, y)
    if (hit === 'cat') w.jump()
    else if (hit === null) w.walkTo(w.toWorld(x))
    else if (hit === view.at) play(hit)
    else w.goTo(hit)
  }

  const stop = view.at >= 0 ? STOPS[view.at] : null
  const done = view.painted.every(Boolean)

  return (
    <section className="walk" ref={hero} aria-label="A walk through my paintings">
      <canvas
        ref={el} aria-hidden="true"
        onPointerDown={(e) => { down.current = { x: e.clientX, y: e.clientY } }}
        onPointerUp={tap}
        onPointerMove={(e) => { if (e.pointerType === 'mouse') { const [x, y] = spot(e); el.current!.style.cursor = world.current!.hit(x, y) === null ? 'default' : 'pointer' } }}
      />
      <div className="walk-title" ref={title}>
        <h1>AI, games and a&nbsp;lot of clouds</h1>
        <p>I’m Adil, an AI consultant from Lahore. This is a sketch of everything I do. Walk the cat through it and it paints itself.</p>
        <p className="walk-go">
          <button type="button" className="go" onClick={() => world.current?.stroll()}>Start walking</button>
          <button type="button" className="plain" onClick={() => hero.current?.nextElementSibling?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>Just show me the page</button>
        </p>
      </div>

      <button type="button" className="motto" ref={motto} aria-label="Walk back to the start" onClick={() => world.current?.goHome()}>AI, games and<br />a lot of clouds</button>

      <div className="card-spot" aria-live="polite">
        {!stop && last >= 0 && <button type="button" className="folded" onClick={() => world.current?.goTo(last)}><i style={{ background: STOPS[last].colors[1] }} />{STOPS[last].title}</button>}
        {stop && (
          <div className="card" key={stop.id} data-stop={view.at} ref={card}>
            <span className="peg" aria-hidden="true" />
            <h2>{stop.title}</h2>
            <p>{stop.text}</p>
            <p className="card-go">
              {stop.doors ? stop.doors.map(([kind, name]) => <Door key={kind} className="go" kind={kind} from={leave}>{name}</Door>) : stop.to ? <Link className="go" to={stop.to}>{stop.link}</Link> : <a className="go" href={`mailto:${LINKS.email}`}>{stop.link}</a>}
              <button type="button" className="plain" onClick={() => play(view.at)}>{stop.toy}</button>
            </p>
            {said && <p className="said">{said}</p>}
            {done && stop.id === 'hello' && <p className="said">You painted the whole thing. <button type="button" className="plain" onClick={() => world.current?.blank()}>Start on fresh paper</button></p>}
            <div className="card-foot">
              <Swatches colors={stop.colors} />
              {(view.tour || view.ahead) && (
                <button type="button" className="plain" onClick={() => (view.tour ? world.current?.pause() : world.current?.stroll())}>
                  {view.tour ? 'Pause' : calm ? 'Next stop' : 'Keep walking'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <nav className="tags" aria-label="Places in the painting">
        {STOPS.map((s, i) => (
          <button
            type="button" key={s.id} aria-current={view.at === i ? 'location' : undefined}
            className={view.painted[i] ? 'wet' : ''} onClick={() => world.current?.goTo(i)}
          >
            <i style={view.painted[i] ? { background: s.colors[1] } : undefined} aria-hidden="true" />{s.label}{view.painted[i] && <span>{s.title}</span>}
          </button>
        ))}
      </nav>
      {!view.moved && <p className="hint"><span className="keys">Use the arrow keys, or click where you want to go</span><span className="taps">Tap where you want to go</span></p>}
    </section>
  )
}

export default Walk
