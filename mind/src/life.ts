// The cat's life, with no AI and no network in it: how he feels, what he can do, and what happens when he does it.
import { WHO } from './persona.ts'

export type Need = 'food' | 'energy' | 'fun' | 'love'
export type Needs = Record<Need, number>
export type Place = 'basket' | 'bowl' | 'easel' | 'pi' | 'dog' | 'sign' | 'mail'
export const GIFTS = ['fish', 'yarn', 'box', 'flower'] as const
export type Gift = typeof GIFTS[number]

export interface Life {
  born: number
  at: number            // when the needs below were last worked out
  needs: Needs
  move: MoveId
  place: Place
  from: Place           // where he walked from
  since: number
  until: number
  because: string       // his own words. Empty when it was habit
  say: string
  recent: MoveId[]
  events: string[]      // what happened since he last thought
  lines: string[]       // what he said and why, lately, so he finds new words
  stock: Record<Gift, number>
  bowl: number
  day: string           // Lahore date the bowl was last filled
  pets: number
  petsToday: number
  gifts: number
}

interface Move { place: Place; mins: number; gain: Partial<Needs>; what: string; can?: (s: Life, hour: number) => boolean; asleep?: boolean }

const night = (h: number) => h >= 19 || h < 6
export const MOVES = {
  eat: { place: 'bowl', mins: 3, gain: { food: 45 }, what: 'eat from the bowl', can: (s) => s.bowl > 0 && s.needs.food < 60 },
  fish: { place: 'bowl', mins: 3, gain: { food: 30, love: 8, fun: 5 }, what: 'eat a fish a visitor left', can: (s) => s.stock.fish > 0 && s.needs.food < 90 },
  nap: { place: 'basket', mins: 25, gain: { energy: 30 }, what: 'nap in the basket', can: (s) => s.needs.energy < 45, asleep: true },
  sleep: { place: 'basket', mins: 120, gain: { energy: 60 }, what: 'sleep properly, for a couple of hours', can: (s, h) => night(h) && s.needs.energy < 75, asleep: true },
  paint: { place: 'easel', mins: 12, gain: { fun: 28, energy: -5 }, what: 'paint at the easel' },
  type: { place: 'pi', mins: 8, gain: { fun: 20 }, what: 'walk on the keyboard of the tiny computer' },
  chase: { place: 'dog', mins: 6, gain: { fun: 32, energy: -12, food: -5 }, what: 'chase the robot dog', can: (s) => s.needs.energy > 25 },
  stars: { place: 'sign', mins: 12, gain: { fun: 22 }, what: 'watch the stars and the small black hole by the signpost', can: (_, h) => night(h) },
  clouds: { place: 'sign', mins: 10, gain: { fun: 18, energy: 3 }, what: 'watch the clouds by the signpost', can: (_, h) => !night(h) },
  post: { place: 'mail', mins: 4, gain: { fun: 8, love: 6 }, what: 'sit by the mailbox and wait for visitors' },
  yarn: { place: 'basket', mins: 7, gain: { fun: 26, energy: -5 }, what: 'fight the ball of yarn', can: (s) => s.stock.yarn > 0 },
  box: { place: 'basket', mins: 15, gain: { love: 6, fun: 12, energy: 6 }, what: 'sit in the cardboard box', can: (s) => s.stock.box > 0 },
  flower: { place: 'basket', mins: 4, gain: { love: 10, fun: 6 }, what: 'smell the flowers visitors left', can: (s) => s.stock.flower > 0 },
  wash: { place: 'basket', mins: 5, gain: { love: 8 }, what: 'wash, very thoroughly' },
} satisfies Record<string, Move>
export type MoveId = keyof typeof MOVES
const move = (id: MoveId): Move => MOVES[id]

const MIN = 60_000, NEEDS: Need[] = ['food', 'energy', 'fun', 'love']
const AWAKE: Needs = { food: -6, energy: -8, fun: -10, love: -5 }     // an hour
const ASLEEP: Needs = { food: -2, energy: 0, fun: -2, love: -1.5 }
const clamp = (v: number) => Math.max(0, Math.min(100, v))

/** Lahore keeps one time all year: five hours ahead of UTC. */
export const lahore = (now: number) => { const d = new Date(now + 5 * 60 * MIN); return { day: d.toISOString().slice(0, 10), hour: d.getUTCHours(), clock: d.toISOString().slice(11, 16) } }
export const asleep = (s: Life) => !!move(s.move).asleep

export function birth(now: number): Life {
  return {
    born: now, at: now, needs: { food: 60, energy: 85, fun: 45, love: 50 },
    move: 'post', place: 'mail', from: 'basket', since: now, until: now + MIN, because: '', say: '',
    recent: [], lines: [], events: ['You have just arrived in this world. Everything is new.'],
    stock: { fish: 0, yarn: 0, box: 0, flower: 0 }, bowl: 4, day: lahore(now).day, pets: 0, petsToday: 0, gifts: 0,
  }
}

/** Doing the same thing again and again gets boring. */
const novelty = (s: Life) => .45 ** s.recent.slice(0, -1).filter((m) => m === s.move).length

/** Bring how he feels up to date. */
export function settle(s: Life, now: number): Life {
  if (now <= s.at) return s
  const m = move(s.move), needs = { ...s.needs }
  const hours = (now - s.at) / (60 * MIN)
  const doing = Math.max(0, Math.min(now, s.until) - s.at) / (m.mins * MIN)
  for (const n of NEEDS) {
    const g = (m.gain[n] ?? 0) * (n === 'fun' ? novelty(s) : 1)
    needs[n] = clamp(needs[n] + (m.asleep ? ASLEEP : AWAKE)[n] * hours + g * doing)
  }
  const { day } = lahore(now), fresh = day !== s.day
  return { ...s, needs, at: now, ...(fresh ? { day, bowl: 4, petsToday: 0 } : {}) }
}

/** What he could do next. Nothing he's done in his last three moves, bar sleeping, and only sleep when he's worn out. */
export function offers(s: Life, now: number): MoveId[] {
  const { hour } = lahore(now), can = (id: MoveId) => move(id).can?.(s, hour) ?? true
  const all = (Object.keys(MOVES) as MoveId[]).filter((id) => can(id) && (move(id).asleep || ![s.move, ...s.recent.slice(-3)].includes(id)))
  const rest = all.filter((id) => move(id).asleep)
  return s.needs.energy < 8 && rest.length ? rest : all
}

/** With no AI to ask, he does whatever helps most with what he's shortest of. */
export function habit(s: Life, now: number): MoveId {
  const worth = (id: MoveId) => {
    const g = move(id).gain, seen = .5 ** s.recent.filter((m) => m === id).length
    return NEEDS.reduce((sum, n) => sum + (g[n] ?? 0) * ((100 - s.needs[n]) / 100) ** 2, 0) * seen * (move(id).asleep && s.needs.energy > 60 ? .4 : 1)
  }
  return offers(s, now).reduce((a, b) => (worth(b) > worth(a) ? b : a))
}

export interface Choice { move: MoveId; because: string; say: string; remember: string }

export function begin(s: Life, c: Choice, now: number): Life {
  const m = move(c.move), stock = { ...s.stock }
  if (c.move === 'fish') stock.fish--
  return {
    ...s, stock, bowl: c.move === 'eat' ? s.bowl - 1 : s.bowl,
    move: c.move, from: s.place, place: m.place, since: now, until: now + m.mins * MIN,
    because: c.because, say: c.say, recent: [...s.recent, c.move].slice(-6), events: [], lines: [...s.lines, ...[c.because, c.say].filter(Boolean)].slice(-10),
  }
}

const event = (s: Life, text: string) => [...s.events, text].slice(-5)
export function pet(s: Life): Life {
  const first = !s.events.some((e) => e.startsWith('Visitors stroked'))
  return { ...s, pets: s.pets + 1, petsToday: s.petsToday + 1, needs: { ...s.needs, love: clamp(s.needs.love + 3) }, events: first ? event(s, 'Visitors stroked you.') : s.events }
}
export function give(s: Life, what: Gift, where: string): Life {
  return { ...s, gifts: s.gifts + 1, stock: { ...s.stock, [what]: Math.min(9, s.stock[what] + 1) }, events: event(s, `A visitor${where} left you ${what === 'yarn' ? 'some' : 'a'} ${what}.`) }
}

const feel = (v: number, words: string[]) => words[Math.min(words.length - 1, Math.floor(v / 100 * words.length))]
export const feelings = (n: Needs) => [
  feel(n.food, ['starving', 'hungry', 'fed', 'full']), feel(n.energy, ['worn out', 'sleepy', 'awake', 'full of energy']),
  feel(n.fun, ['bored', 'restless', 'content', 'delighted']), feel(n.love, ['lonely', 'wanting company', 'loved', 'adored']),
].join(', ')

export function question(s: Life, now: number, memories: string[]) {
  const { hour, clock } = lahore(now), list = offers(s, now)
  return {
    system: `${WHO}
Pick what to do next. Reply with one JSON object and nothing else:
{"move": the word before the colon in the list, "because": why, in first person, under 25 words, "say": something you say out loud, under 8 words, or "", "remember": one short sentence in first person, or ""}
Fill in "remember" only for something new you'd still want to know next month: a favourite, an enemy, a discovery, a plan. Presents are remembered for you. Otherwise leave it empty. Only mention visitors and gifts that are listed below. Find new words and new thoughts each time. No links, no real people, nothing rude.`,
    user: `It is ${clock} in Lahore, ${night(hour) ? 'and dark' : 'and light'}. Day ${Math.floor((now - s.born) / (1440 * MIN)) + 1} of your life.
You feel: ${feelings(s.needs)}.
You just finished: ${move(s.move).what}.${s.because ? ` Your reason was: "${s.because}"` : ''}
Before that: ${s.recent.slice(-5, -1).map((m) => move(m).what).join('; ') || 'nothing much'}.
Since then: ${s.events.join(' ') || 'nothing new.'}
You remember: ${memories.join(' / ') || 'nothing yet.'}
You already said these, so don't say them again: ${s.lines.join(' / ') || 'nothing yet.'}
You own: ${GIFTS.filter((g) => s.stock[g]).map((g) => `${g} x${s.stock[g]}`).join(', ') || 'no presents yet'}. Meals left in the bowl today: ${s.bowl}.
You can:
${list.map((id) => `- ${id}: ${move(id).what}`).join('\n')}`,
  }
}

/** Only words fit to print, or nothing. */
const words = (v: unknown, max: number) => {
  if (typeof v !== 'string') return ''
  const t = v.replace(/\s+/g, ' ').trim()
  return t.length > max || /https?:|www\.|[<>@{}]/i.test(t) ? '' : t
}
/** Read the model's answer. Null if he can't do what it says, so habit takes over. */
export function answer(text: string, list: MoveId[]): Choice | null {
  const cut = text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)
  try {
    const a = JSON.parse(cut) as Record<string, unknown>
    // Now and then it counts down the list instead of naming a move.
    const id = (typeof a.move === 'number' ? list[a.move - 1] : a.move) as MoveId, because = words(a.because, 220)
    return list.includes(id) && because ? { move: id, because, say: words(a.say, 70), remember: words(a.remember, 140) } : null
  } catch { return null }
}

const COMMON = new Set('a an and are at be but by for from gave gift had has have i in is it its left me my of on or present so that the there this to very visitor was were with you your'.split(' '))
const gist = (t: string) => new Set((t.toLowerCase().match(/[a-z]+/g) ?? []).filter((w) => !COMMON.has(w)).map((w) => w.replace(/(?<=..)s$/, '')))
/** Whether a new memory is an old one over again. Only the words that carry the meaning count: "a fish from Japan" and "a fish from Germany" are two memories. */
export const known = (old: string[], text: string) => {
  const b = gist(text)
  return old.some((o) => { const a = gist(o), same = [...b].filter((w) => a.has(w)).length; return same >= Math.max(a.size, b.size) * .75 })
}

export const thanks = (what: Gift, where: string) => `A visitor${where} left me ${what === 'yarn' ? 'some' : 'a'} ${what}.`

export interface Page { at: number; move: MoveId; because: string }
/** Once a day he reads his diary back and decides what to keep. */
export function lookBack(pages: Page[], memories: string[], most: number) {
  const told = pages.filter((p) => p.because).slice(-150)
  return {
    system: `${WHO}
It is night, and you are reading your own diary. Choose what you want to remember for weeks: favourites, enemies, discoveries, plans, things you believe now. Look for what keeps coming back, not single moments.
Reply with one JSON array and nothing else: up to ${most} strings, each one short sentence in first person, under 18 words. Only use what the diary says. Leave out presents and who sent them, because those are kept already, and anything you already remember. No links, no real people, nothing rude.`,
    user: `You already remember: ${memories.join(' / ') || 'nothing yet.'}
Your diary, oldest first:
${told.map((p) => `- ${lahore(p.at).day.slice(5)} ${lahore(p.at).clock}, ${move(p.move).what}: ${p.because}`).join('\n')}`,
  }
}
/** Read what he chose. Null if it isn't a list at all. */
export function kept(text: string, memories: string[], most: number): string[] | null {
  try {
    const a = JSON.parse(text.slice(text.indexOf('['), text.lastIndexOf(']') + 1)) as unknown
    if (!Array.isArray(a)) return null
    const out: string[] = []
    for (const v of a) { const t = words(v, 140); if (t && out.length < most && !known([...memories, ...out], t)) out.push(t) }
    return out
  } catch { return null }
}
