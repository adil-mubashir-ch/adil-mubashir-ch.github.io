import type { World } from './engine'

// Ways of getting about: through a black hole, shipped off by a cloud, or a long jump back to the start. Trip.tsx draws them.
export type Kind = 'hole' | 'cloud' | 'home' | Page
/** Pages with a short trip of their own. short.ts and lab.ts draw them. */
export type Page = 'work' | 'videos' | 'games' | 'art' | 'writing' | 'robots' | 'edge'
/** The cat's feet on screen, and how big it is. suit: it's dressed for space. */
export interface Spot { x: number; y: number; size: number; suit?: boolean }
export const ROADS: Record<Kind, string> = { hole: '/from-scratch', cloud: '/architect', home: '/', work: '/work', videos: '/videos', games: '/games', art: '/art', writing: '/writing', robots: '/robots', edge: '/edge' }

/** What's on screen right now: the walk, if there is one, and how far along the character at the bottom of a page is. */
export const stage: { world: World | null; trail: number } = { world: null, trail: 0 }

let go: ((kind: Kind, from?: Spot) => void) | null = null
export const onTravel = (f: typeof go) => { go = f }
export const travel = (kind: Kind, from?: Spot) => go?.(kind, from)
