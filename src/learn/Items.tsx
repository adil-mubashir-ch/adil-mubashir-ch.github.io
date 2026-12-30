import type { Item } from './course'
import { day, safe, type Done } from './progress'

/** A list of things to build or learn, with the finished ones ticked. */
export function Items({ items, done, next }: { items: Item[]; done: Record<string, Done>; next?: string }) {
  return (
    <ul className="items">
      {items.map((q) => {
        const d = done[q.id], link = safe(d?.link)
        return (
          <li key={q.id} className={d ? 'is-done' : q.id === next ? 'is-next' : ''}>
            <i aria-hidden="true" />
            <div>
              <h4>{q.title}{q.boss && <span className="boss">Boss</span>}</h4>
              {q.text && <p>{q.text}</p>}
              {d ? <p className="when">Done {day(d.done)}{d.note && `. ${d.note}`}{link && <> <a href={link}>See it<span className="sr">: {q.title}</span></a></>}</p>
                : q.id === next && <p className="when">Up next</p>}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function Pips({ items, done }: { items: Item[]; done: Record<string, Done> }) {
  const n = items.filter((q) => done[q.id]).length
  return <span className="pips"><span className="sr">{n} of {items.length} done</span>{items.map((q) => <i key={q.id} className={done[q.id] ? 'on' : ''} aria-hidden="true" />)}</span>
}
