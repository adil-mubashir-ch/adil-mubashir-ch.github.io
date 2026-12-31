import { useRef, useState } from 'react'
import { BLOCKS, EXAMS, ORDER, type Exam } from '../learn/course'
import { Items, Pips } from '../learn/Items'
import { Plan } from '../learn/Plan'
import { lessons, SCALING } from '../learn/tracks'
import { day, safe, useProgress, type Done } from '../learn/progress'
import { Door } from '../world/Door'
import { Floater } from '../world/Floater'

const TRACKS = [
  { id: 'core', name: 'Core path', text: 'Twelve weeks, from Git to a fleet of robots.' },
  { id: 'ai', name: 'AI engineering', text: 'Evals, agents, app stacks and making models cheaper to run.' },
  { id: 'cloud', name: 'Four clouds', text: 'The same ideas again on AWS, Google Cloud, Azure and Databricks.' },
]
const QUESTS = ORDER.flatMap((id) => BLOCKS.find((b) => b.id === id)!.quests)

/** How much of the coursework behind an exam is finished, weighted the way the exam is. */
function covered(exam: Exam, done: Record<string, Done>) {
  let sum = 0, all = 0
  for (const [weight, quests] of exam.parts) { all += weight; sum += weight * quests.filter((q) => done[q.replace(/^x:/, '')]).length / Math.max(1, quests.length) }
  return Math.round(100 * sum / all)
}

function Architect() {
  const { architect: done, exams, scaling, updated } = useProgress()
  const next = QUESTS.find((q) => !done[q.id]), here = BLOCKS.find((b) => b.quests.some((q) => q.id === next?.id))
  const count = QUESTS.filter((q) => done[q.id]).length
  const [open, setOpen] = useState<Record<string, boolean>>({})
  const list = useRef<HTMLDivElement>(null)
  const isOpen = (id: string) => open[id] ?? id === here?.id
  const show = (id: string) => {
    setOpen((o) => ({ ...o, [id]: true }))
    list.current?.querySelector(`#block-${id}`)?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div className="head sky">
        <div className="wrap">
          <h1>Architect’s path</h1>
          <p>I know how to train a model. This is me learning everything around it: the databases, queues, clouds and guardrails that keep one running. It’s a city I’m building one container at a time.</p>
          <div className="tally">
            <p><strong>{count} of {QUESTS.length}</strong> containers placed</p>
            <p>{next ? <>Up next: <strong>{next.title}</strong></> : <strong>City finished.</strong>}</p>
            {updated && <p className="quiet">Updated {day(updated)}</p>}
          </div>
          <div className="city">
            {BLOCKS.map((b, i) => (
              <button
                type="button" key={b.id} className={`tower ${b.track}`} onClick={() => show(b.id)} title={b.name}
                style={{ marginBottom: `${(1.1 + Math.sin(i * .9) * .7 + Math.sin(i * .37) * .5).toFixed(2)}rem` }}
                aria-label={`${b.name}, ${b.quests.filter((q) => done[q.id]).length} of ${b.quests.length} done`}
              >
                {b === here && <Floater who="cat" />}
                {[...b.quests].reverse().map((q) => <i key={q.id} className={done[q.id] ? 'on' : q.id === next?.id ? 'next' : ''} />)}
                <span>{b.code}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="wrap block" ref={list}>
        <h2>The plan</h2>
        <p className="lead">Every dashed box up there is a lesson with a hands-on lab, or a boss: a whole system to design. Click a tower to see what’s in it.</p>
        {TRACKS.map((t) => (
          <div className="track" key={t.id}>
            <div><h3>{t.name}</h3><p>{t.text}</p></div>
            <div>
              {BLOCKS.filter((b) => b.track === t.id).map((b) => (
                <details key={b.id} id={`block-${b.id}`} open={isOpen(b.id)} onToggle={(e) => { const on = e.currentTarget.open; setOpen((o) => ({ ...o, [b.id]: on })) }}>
                  <summary><span>{b.name}</span><Pips items={b.quests} done={done} /></summary>
                  <p>{b.text}</p>
                  <Items items={b.quests} done={done} next={next?.id} />
                </details>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="wrap block">
        <h2>The book beside it</h2>
        <p className="lead">What happens when one machine isn’t enough. I’m reading it next to the path, so it isn’t counted in the city.</p>
        <Plan tracks={SCALING} done={scaling} next={Object.keys(scaling).length ? lessons(SCALING).find((q) => !scaling[q.id])?.id : undefined} />
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>Exams on the horizon</h2>
          <p className="lead">Nine exams this path lines up with. The bar is how much of the coursework behind each one I’ve finished, not a score.</p>
          <ul className="exams">
            {EXAMS.map((e) => {
              const n = covered(e, done), got = exams[e.id], link = safe(got?.link)
              return (
                <li key={e.id}>
                  <p className="quiet">{e.by}, {e.code}</p>
                  <h3>{e.name}</h3>
                  {got ? <p><strong>Passed {day(got.done)}</strong>{link && <> <a href={link}>See it<span className="sr">: {e.name}</span></a></>}</p>
                    : <p className="meter"><i aria-hidden="true"><b style={{ width: `${n}%` }} /></i>{n}%<span className="sr"> of the coursework done</span></p>}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="wrap block other">
        <h2>Or fall into a black hole</h2>
        <p className="lead">When I’m not in the cloud I’m learning C++ from scratch. The way there is less gentle.</p>
        <p><Door kind="hole" className="go">Fall in</Door></p>
      </section>
    </>
  )
}

export default Architect
