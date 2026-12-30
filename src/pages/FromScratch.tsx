import { useEffect, useRef, useState } from 'react'
import { CHAPTERS } from '../learn/course'
import { mount } from '../learn/demos'
import { Items, Pips } from '../learn/Items'
import { day, useProgress } from '../learn/progress'
import { Door } from '../world/Door'
import { Floater } from '../world/Floater'

const ALL = CHAPTERS.flatMap((c, i) => c.builds.map((b) => ({ ...b, chapter: i })))

function FromScratch() {
  const { cpp, updated } = useProgress()
  const next = ALL.find((b) => !cpp[b.id])
  const [picked, pick] = useState<number | null>(null)
  const open = picked ?? next?.chapter ?? CHAPTERS.length - 1, chapter = CHAPTERS[open]
  const built = ALL.filter((b) => cpp[b.id]).length

  const hole = useRef<HTMLCanvasElement>(null), demo = useRef<HTMLCanvasElement>(null)
  const ctl = useRef<HTMLDivElement>(null), read = useRef<HTMLParagraphElement>(null)
  const stage = useRef<ReturnType<typeof mount> | null>(null)
  useEffect(() => {
    const s = stage.current = mount({ hole: hole.current!, demo: demo.current!, ctl: ctl.current!, read: read.current! })
    return () => s.destroy()
  }, [])
  useEffect(() => { stage.current?.show(chapter.demo) }, [chapter.demo])

  return (
    <>
      <div className="space">
        <canvas ref={hole} role="img" aria-label="A black hole with a glowing disk, drawn in dots" />
        <div className="wrap">
          <h1>From scratch</h1>
          <p>I’m learning C++ again by building everything myself: pictures, physics, a 3D renderer, and in the end a black hole like this one. I type every line. Nothing pasted, nothing written by AI.</p>
          <div className="tally">
            <p><strong>{built} of {ALL.length}</strong> built</p>
            <p>{next ? <>Up next: <strong>{next.title}</strong></> : <strong>All of it, built.</strong>}</p>
            {updated && <p className="quiet">Updated {day(updated)}</p>}
          </div>
        </div>
        <Floater who="astronaut" />
      </div>

      <section className="wrap block">
        <h2>Ten chapters</h2>
        <p className="lead">Each one ends in a boss: something worth filming. A dot fills in when I’ve built it.</p>
        <div className="chapters" role="group" aria-label="Chapters">
          {CHAPTERS.map((c, i) => (
            <button type="button" key={c.name} aria-pressed={i === open} onClick={() => pick(i)}>
              <small>{i}</small><span>{c.name}</span><Pips items={c.builds} done={cpp} />
            </button>
          ))}
        </div>
        <div className="chapter">
          <div>
            <h3>{chapter.name}</h3>
            <p>{chapter.text}</p>
            <Items items={chapter.builds} done={cpp} next={next?.id} />
          </div>
          <figure>
            <canvas ref={demo} width="640" height="360" role="img" aria-label={`A small demo for ${chapter.name}`} />
            <div className="ctl" ref={ctl} />
            <p className="read" ref={read} />
            <figcaption>A taste of this chapter, so you can play with it now. It came with the course. Mine goes here when it’s built.</figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap block other">
        <h2>Meanwhile, in the cloud</h2>
        <p className="lead">The other thing I’m learning is how to design AI systems that hold up. The cat has to be shipped there.</p>
        <p><Door kind="cloud" className="go">Take the cloud to the architect’s path</Door></p>
      </section>
    </>
  )
}

export default FromScratch
