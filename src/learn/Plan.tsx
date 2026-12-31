import type { Item } from './course'
import { Items, Pips } from './Items'
import { day, type Done } from './progress'
import type { Track } from './tracks'

/** Every course or book in a track, folded up except for the part I'm on. */
export function Plan({ tracks, done, next }: { tracks: Track[]; done: Record<string, Done>; next?: string }) {
  return tracks.map((t) => (
    <div className="track" key={t.name}>
      <div>
        <h3><a href={t.link}>{t.name}</a></h3>
        <p className="by">{t.by}</p>
        <p>{t.text}</p>
      </div>
      <div>
        {t.parts.map((p) => (
          <details key={p.id} id={`part-${p.id}`} open={p.items.some((q) => q.id === next)}>
            <summary><span>{p.name}</span><Pips items={p.items} done={done} /></summary>
            <Items items={p.items} done={done} next={next} />
          </details>
        ))}
      </div>
    </div>
  ))
}

export function Tally({ all, done, updated }: { all: Item[]; done: Record<string, Done>; updated: string }) {
  const n = all.filter((q) => done[q.id]).length, next = all.find((q) => !done[q.id])
  return (
    <div className="tally">
      <p>{n ? <><strong>{n} of {all.length}</strong> done</> : <><strong>Not started yet.</strong> {all.length} things on the list</>}</p>
      <p>{next ? <>{n ? 'Up next' : 'First up'}: <strong>{next.title}</strong></> : <strong>All of it, done.</strong>}</p>
      {updated && <p className="quiet">Updated {day(updated)}</p>}
    </div>
  )
}
