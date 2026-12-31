import { useEffect, useRef, useState } from 'react'
import { Den } from '../world/den'
import { useMind, type Gift, type MoveId } from '../world/mind'

const DOING: Record<MoveId, string> = {
  eat: 'eating', fish: 'eating a fish somebody left', nap: 'napping', sleep: 'asleep for the night', paint: 'painting',
  type: 'walking on the keyboard', chase: 'chasing the robot dog', stars: 'watching the stars', clouds: 'watching the clouds',
  post: 'waiting by the mailbox', yarn: 'fighting a ball of yarn', box: 'sitting in a box', flower: 'smelling the flowers', wash: 'having a wash',
}
const DID: Record<MoveId, string> = {
  eat: 'Ate', fish: 'Ate a visitor’s fish', nap: 'Took a nap', sleep: 'Went to sleep', paint: 'Painted', type: 'Walked on the keyboard',
  chase: 'Chased the robot dog', stars: 'Watched the stars', clouds: 'Watched the clouds', post: 'Waited by the mailbox',
  yarn: 'Fought the yarn', box: 'Sat in the box', flower: 'Smelled the flowers', wash: 'Had a wash',
}
const GIFTS: [Gift, string][] = [['fish', 'A fish'], ['yarn', 'Some yarn'], ['box', 'A box'], ['flower', 'A flower']]
const NEEDS = [['food', 'Fed', '#e4628c'], ['energy', 'Rested', '#4a9fe8'], ['fun', 'Amused', '#f5c22f'], ['love', 'Loved', '#7a63c7']] as const
const time = (at: number) => new Date(at).toLocaleString('en-GB', { timeZone: 'Asia/Karachi', weekday: 'short', hour: 'numeric', minute: '2-digit', hour12: true })

function Cat() {
  const el = useRef<HTMLCanvasElement>(null)
  const den = useRef<Den | null>(null)
  const { now, lost, act } = useMind()
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const held = useRef<{ x: number; y: number; moved: boolean } | null>(null)
  const sent = useRef(0)
  const name = now?.name || 'Buji'

  useEffect(() => {
    const d = new Den(el.current!); den.current = d
    const size = new ResizeObserver(() => d.resize()); size.observe(el.current!)
    return () => { size.disconnect(); d.destroy(); den.current = null }
  }, [])
  useEffect(() => { if (den.current) den.current.life = now }, [now])

  const stroke = () => {
    den.current?.stroke()
    if (Date.now() - sent.current < 2200) return
    sent.current = Date.now(); void act('pet')
  }
  const give = async (what: Gift) => {
    setBusy(true); setNote('')
    const r = await act(what); setBusy(false)
    if (r === 'yes') den.current?.drop(what)
    setNote(r === 'yes' ? (now?.asleep ? 'Left where the cat will find it after its nap.' : 'Delivered. It may drop everything for this.')
      : r === 'wait' ? 'One present every ten minutes, or it gets spoiled.' : 'That didn’t arrive. Try again in a minute.')
  }

  return (
    <>
      <section className="den" aria-label="Where the cat lives">
        <canvas
          ref={el} aria-hidden="true"
          onPointerDown={(e) => { held.current = { x: e.clientX, y: e.clientY, moved: false } }}
          onPointerMove={(e) => {
            const h = held.current, r = el.current!.getBoundingClientRect()
            if (!h) { if (e.pointerType === 'mouse') el.current!.style.cursor = den.current?.onCat(e.clientX - r.left, e.clientY - r.top) ? 'pointer' : 'grab'; return }
            if (h.moved || Math.abs(e.clientX - h.x) > 8) { den.current?.drag(e.clientX - h.x); h.x = e.clientX; h.moved = true }
          }}
          onPointerUp={(e) => { const h = held.current, r = el.current!.getBoundingClientRect(); held.current = null; if (h && !h.moved && den.current?.onCat(e.clientX - r.left, e.clientY - r.top)) stroke() }}
          onPointerLeave={() => { held.current = null }} onPointerCancel={() => { held.current = null }}
        />
        <div className="den-now">
          <div aria-live="polite">
            <h1>{now ? `${name} is ${DOING[now.move]}` : lost ? 'Buji is out of reach' : 'Looking for Buji'}</h1>
            {now?.because && <p>“{now.because}”</p>}
            {!now && lost && <p>I can’t get through to its mind right now. The page will keep trying.</p>}
          </div>
          <div className="den-do">
            <button type="button" className="go" disabled={!now} onClick={stroke}>Stroke it</button>
            <span>or leave</span>
            {GIFTS.map(([id, label]) => <button type="button" className="plain" key={id} disabled={!now || busy} onClick={() => void give(id)}>{label}</button>)}
          </div>
          <p className="den-note" role="status">{lost && now ? 'Lost touch for a moment. Trying again.' : note}</p>
        </div>
      </section>

      {now && (
        <section className="wrap block den-life">
          <div>
            <h2>How it feels</h2>
            <ul className="needs">
              {NEEDS.map(([k, label, col]) => <li key={k}><span>{label}</span><meter min={0} max={100} value={Math.round(now.needs[k])} style={{ '--c': col } as React.CSSProperties}>{Math.round(now.needs[k])} out of 100</meter></li>)}
            </ul>
            <p>Day {now.days} of its life. It has had {now.thoughts} {now.thoughts === 1 ? 'thought' : 'thoughts'} today, {now.pets} {now.pets === 1 ? 'stroke' : 'strokes'} and {now.gifts} {now.gifts === 1 ? 'present' : 'presents'} so far.</p>
            {now.memory.length > 0 && <><h3>Things it remembers</h3><ul className="memories">{now.memory.map((m) => <li key={m.text}>{m.text}</li>)}</ul></>}
          </div>
          <div>
            <h2>Its diary</h2>
            <ol className="diary">
              {now.diary.map((d) => <li key={d.at}><time dateTime={new Date(d.at).toISOString()}>{time(d.at)}</time><div><strong>{DID[d.move]}</strong>{d.because && <p>{d.because}</p>}</div></li>)}
            </ol>
          </div>
        </section>
      )}

      <section className="wrap block">
        <h2>How it works</h2>
        <p className="lead">There is one Buji, and everyone who visits sees the same one, on Lahore time. Ordinary code keeps track of how hungry, tired, bored or lonely it is. Each time it finishes something, a small language model sees how it feels, what happened and what it could do next, then picks one and says why.</p>
        <p className="lead">The words in the diary are the model’s own. An entry with no words was habit, with no model asked. Once a day, after midnight, Buji reads its diary back and picks a few things to remember.</p>
        <p className="lead">When a present arrives, Buji is told which country it came from, and nothing else about you. It remembers that, and may mention it here.</p>
      </section>
    </>
  )
}

export default Cat
