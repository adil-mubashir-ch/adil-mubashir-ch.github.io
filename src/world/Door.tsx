import type { MouseEvent, ReactNode } from 'react'
import { ROADS, travel, type Kind, type Spot } from './travel'

/** A normal link that takes the scenic route when it's clicked. */
export function Door({ kind, className, from, children }: { kind: Kind; className?: string; from?: () => Spot | undefined; children: ReactNode }) {
  const click = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return // opening in a new tab still works
    e.preventDefault(); travel(kind, from?.())
  }
  return <a className={className} href={`#${ROADS[kind]}`} onClick={click}>{children}</a>
}
