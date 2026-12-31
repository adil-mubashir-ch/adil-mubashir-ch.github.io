import { useEffect, useState } from 'react'

/** One finished thing. Only the date is needed. Shape of public/progress.json, which the README explains. */
export interface Done { done: string; link?: string; note?: string }
export interface Progress { updated: string; cpp: Record<string, Done>; architect: Record<string, Done>; exams: Record<string, Done>; robots: Record<string, Done>; edge: Record<string, Done>; scaling: Record<string, Done> }

const EMPTY: Progress = { updated: '', cpp: {}, architect: {}, exams: {}, robots: {}, edge: {}, scaling: {} }
// Read straight from the repo, so an edit shows up within minutes and needs no new build.
const LIVE = 'https://raw.githubusercontent.com/adil-mubashir-ch/adil-mubashir-ch.github.io/main/public/progress.json'
const local = ['localhost', '127.0.0.1'].includes(location.hostname)

const read = async (url: string): Promise<Progress> => {
  const r = await fetch(url)
  if (!r.ok) throw new Error(`${r.status}`)
  return { ...EMPTY, ...await r.json() }
}
let once: Promise<Progress> | undefined
const load = () => once ??= read(local ? '/progress.json' : LIVE).catch(() => read('/progress.json')).catch(() => EMPTY)

export function useProgress() {
  const [p, set] = useState(EMPTY)
  useEffect(() => { let on = true; void load().then((v) => { if (on) set(v) }); return () => { on = false } }, [])
  return p
}

export const day = (iso: string) => {
  const d = new Date(`${iso}T12:00:00`)
  return Number.isNaN(+d) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
export const safe = (url?: string) => (url?.startsWith('https://') ? url : undefined)
