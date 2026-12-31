import { Items } from '../learn/Items'
import { Plan, Tally } from '../learn/Plan'
import { useProgress } from '../learn/progress'
import { ALL_EDGE, EDGE, EDGE_BUILDS } from '../learn/tracks'
import { Door } from '../world/Door'
import { Floater } from '../world/Floater'

const PARTS = [...EDGE.flatMap((t, i) => t.parts.map((p) => ({ ...p, book: t.name, color: i }))), { id: 'builds', name: 'What I’ll build', book: '', color: 5, items: EDGE_BUILDS }]

function Edge() {
  const { edge: done, updated } = useProgress()
  const next = ALL_EDGE.find((q) => !done[q.id])
  const show = (id: string) => {
    const part = document.getElementById(`part-${id}`)
    if (part instanceof HTMLDetailsElement) part.open = true
    part?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  return (
    <>
      <div className="head board">
        <div className="wrap">
          <h1>Tiny AI</h1>
          <p>I keep giving a $5 chip jobs it was never meant to have. This is me learning the science behind it, on three computers that each fit in a hand.</p>
          <Tally all={ALL_EDGE} done={done} updated={updated} />
          <div className="chip">
            <Floater who="cat" />
            <div className="die">
              {PARTS.map((p) => (
                <button
                  type="button" key={p.id} className={`c${p.color}`} onClick={() => show(p.id)} title={p.book ? `${p.book}: ${p.name}` : p.name}
                  aria-label={`${p.book ? `${p.book}, ` : ''}${p.name}, ${p.items.filter((q) => done[q.id]).length} of ${p.items.length} done`}
                >
                  {p.items.map((q) => <i key={q.id} className={done[q.id] ? 'on' : q === next ? 'next' : ''} />)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="wrap block">
        <h2>The plan</h2>
        <p className="lead">Every square on that chip is a chapter or a build, and it lights up when I’m done with it. The theory first, then a microcontroller, a Raspberry Pi and an Arduino.</p>
        <Plan tracks={EDGE} done={done} next={next?.id} />
      </section>

      <section className="tint">
        <div className="wrap block" id="part-builds">
          <h2>What I’ll build with it</h2>
          <p className="lead">The part worth showing people. Each one gets a link here when it works.</p>
          <div className="builds"><Items items={EDGE_BUILDS} done={done} next={next?.id} /></div>
        </div>
      </section>

      <section className="wrap block other">
        <h2>Or give it arms</h2>
        <p className="lead">A small brain is more fun with something to move.</p>
        <p><Door kind="robots" className="go">Get picked up by a robot</Door></p>
      </section>
    </>
  )
}

export default Edge
