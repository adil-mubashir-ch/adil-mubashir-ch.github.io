// Talks to the cat's mind, which runs in mind/ on Cloudflare.
import { useCallback, useEffect, useState } from 'react'
import type { Gift, MoveId, Needs, Place } from '../../mind/src/life'

export type { Gift, MoveId, Place }
export interface Now {
  now: number; name: string; days: number; move: MoveId; place: Place; from: Place; since: number; until: number
  because: string; say: string; asleep: boolean; needs: Needs; feels: string; stock: Record<Gift, number>
  pets: number; petsToday: number; gifts: number; thoughts: number
  diary: { at: number; move: MoveId; because: string }[]; memory: { at: number; text: string }[]
}
const local = ['localhost', '127.0.0.1'].includes(location.hostname)
const MIND = local ? 'http://localhost:8787' : 'https://cat-mind.adil-mubashir.workers.dev'

/** How far this computer's clock is from his. */
export const clock = { off: 0 }
const ask = async (path: string, method = 'GET') => {
  const r = await fetch(MIND + path, { method, signal: AbortSignal.timeout(12_000) })
  if (!r.ok) throw new Error(`${r.status}`)
  const v = await r.json() as Now & { ok?: boolean }
  clock.off = v.now - Date.now()
  return v
}

/** What he's up to, asked again every so often while the page is on screen. null: not heard yet. */
export function useMind() {
  const [now, set] = useState<Now | null>(null)
  const [lost, setLost] = useState(false)
  useEffect(() => {
    let timer = 0, on = true
    const look = async () => {
      clearTimeout(timer)
      if (document.hidden) return
      let wait = 30_000
      try {
        const v = await ask('/now'); if (!on) return
        set(v); setLost(false)
        wait = Math.min(wait, Math.max(3000, v.until - v.now + 6000))   // soon after he's due to finish
      } catch { if (!on) return; setLost(true); wait = 60_000 }
      timer = window.setTimeout(look, wait)
    }
    const seen = () => { if (!document.hidden) void look() }
    void look(); document.addEventListener('visibilitychange', seen)
    return () => { on = false; clearTimeout(timer); document.removeEventListener('visibilitychange', seen) }
  }, [])
  /** 'yes', 'wait' if it's too soon after the last one, or 'no' if he can't be reached. */
  const act = useCallback(async (what: 'pet' | Gift) => {
    try { const v = await ask(`/${what}`, 'POST'); set(v); return v.ok ? 'yes' as const : 'wait' as const } catch { return 'no' as const }
  }, [])
  return { now, lost, act }
}
