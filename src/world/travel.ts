// Two ways of leaving: through a black hole, or shipped off by a cloud. Trip.tsx draws them.
export type Kind = 'hole' | 'cloud'
export interface Spot { x: number; y: number; size: number }
export const ROADS: Record<Kind, string> = { hole: '/from-scratch', cloud: '/architect' }

let go: ((kind: Kind, from?: Spot) => void) | null = null
export const onTravel = (f: typeof go) => { go = f }
/** from: where the cat's feet are on screen, and how big it is. */
export const travel = (kind: Kind, from?: Spot) => go?.(kind, from)
