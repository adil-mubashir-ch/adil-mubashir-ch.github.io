// The cat's mind. One Durable Object holds the one cat that everybody sees. An alarm goes off when he
// finishes what he's doing, and that's when he thinks.
import { DurableObject } from 'cloudflare:workers'
import { answer, asleep, begin, birth, feelings, GIFTS, give, habit, known, lahore, offers, pet, question, settle, type Choice, type Gift, type Life } from './life.ts'
import { NAME } from './persona.ts'

interface Env { CAT: DurableObjectNamespace<Cat>; AI?: Ai; ORIGINS: string }

const MODEL = '@cf/google/gemma-4-26b-a4b-it'
const COST = { in: 9091 / 1e6, out: 27273 / 1e6 }   // neurons a token, from Cloudflare's price list
const DAILY = 8000     // stop thinking here. The free plan gives 10,000 a day
const ACTS = 15_000    // strokes and gifts a day, so a busy day can't use up the free storage writes
const PATIENCE = 90_000 // a gift can't make him think again sooner than this

interface Spent { day: string; neurons: number; thoughts: number; acts: number }

export class Cat extends DurableObject<Env> {
  private life!: Life
  private spent!: Spent
  private thinking = false
  private seen = new Map<string, number>()   // who did what lately. Never stored

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env)
    void ctx.blockConcurrencyWhile(async () => {
      const sql = ctx.storage.sql
      sql.exec('CREATE TABLE IF NOT EXISTS diary (at INTEGER, move TEXT, because TEXT)')
      sql.exec('CREATE TABLE IF NOT EXISTS memory (at INTEGER, text TEXT)')
      this.life = await ctx.storage.get<Life>('life') ?? birth(Date.now())
      this.spent = await ctx.storage.get<Spent>('spent') ?? { day: '', neurons: 0, thoughts: 0, acts: 0 }
      await this.wake()
    })
  }

  /** Make sure there is a next thought on the way. */
  async wake() { if (await this.ctx.storage.getAlarm() === null) await this.ctx.storage.setAlarm(Math.max(Date.now() + 500, this.life.until)) }

  private today() {
    const day = new Date().toISOString().slice(0, 10)   // Cloudflare's day starts at midnight UTC
    if (this.spent.day !== day) this.spent = { day, neurons: 0, thoughts: 0, acts: 0 }
    return this.spent
  }

  private async think(now: number): Promise<Choice | null> {
    const spent = this.today()
    if (!this.env.AI || spent.neurons >= DAILY) return null
    const list = offers(this.life, now)
    const memories = this.ctx.storage.sql.exec<{ text: string }>('SELECT text FROM memory ORDER BY at DESC LIMIT 6').toArray().map((r) => r.text)
    const q = question(this.life, now, memories)
    try {
      const r = await this.env.AI.run(MODEL as keyof AiModels, {
        messages: [{ role: 'system', content: q.system }, { role: 'user', content: q.user }],
        max_completion_tokens: 220, temperature: .9, chat_template_kwargs: { enable_thinking: false },
      } as never, { signal: AbortSignal.timeout(25_000) } as never) as { choices?: { message?: { content?: string } }[]; usage?: { prompt_tokens: number; completion_tokens: number } }
      spent.thoughts++
      spent.neurons += (r.usage?.prompt_tokens ?? 1200) * COST.in + (r.usage?.completion_tokens ?? 220) * COST.out
      const text = r.choices?.[0]?.message?.content ?? '', c = answer(text, list)
      if (!c) console.warn('unusable answer', text.slice(0, 300))
      return c
    } catch (e) { console.warn('no answer', String(e)); return null }
  }

  async alarm() {
    if (this.thinking) return
    this.thinking = true
    try {
      this.life = settle(this.life, Date.now())
      const choice = await this.think(Date.now())
      const now = Date.now()
      this.life = settle(this.life, now)   // someone may have stroked him while he was thinking
      const could = choice && offers(this.life, now).includes(choice.move) ? choice : null
      this.life = begin(this.life, could ?? { move: habit(this.life, now), because: '', say: '', remember: '' }, now)
      const sql = this.ctx.storage.sql
      sql.exec('INSERT INTO diary VALUES (?, ?, ?)', now, this.life.move, this.life.because)
      sql.exec('DELETE FROM diary WHERE at < ?', now - 60 * 86_400_000)
      if (could?.remember && !known(sql.exec<{ text: string }>('SELECT text FROM memory').toArray().map((r) => r.text), could.remember)) {
        sql.exec('INSERT INTO memory VALUES (?, ?)', now, could.remember)
        sql.exec('DELETE FROM memory WHERE at NOT IN (SELECT at FROM memory ORDER BY at DESC LIMIT 40)')
      }
      await this.ctx.storage.put({ life: this.life, spent: this.spent })
    } finally { this.thinking = false }
    await this.ctx.storage.setAlarm(this.life.until)
  }

  now() {
    const now = Date.now(), s = settle(this.life, now), sql = this.ctx.storage.sql
    return {
      now, name: NAME, clock: lahore(now).clock, hour: lahore(now).hour, days: Math.floor((now - s.born) / 86_400_000) + 1,
      move: s.move, place: s.place, from: s.from, since: s.since, until: s.until, because: s.because, say: s.say, asleep: asleep(s),
      needs: s.needs, feels: feelings(s.needs), stock: s.stock, pets: s.pets, petsToday: s.petsToday, gifts: s.gifts,
      thoughts: this.today().thoughts,
      diary: sql.exec<{ at: number; move: string; because: string }>('SELECT at, move, because FROM diary ORDER BY at DESC LIMIT 25').toArray(),
      memory: sql.exec<{ at: number; text: string }>('SELECT at, text FROM memory ORDER BY at DESC LIMIT 8').toArray(),
    }
  }

  /** One stroke every two seconds and one gift every ten minutes for each visitor. */
  private tooSoon(key: string, wait: number) {
    const now = Date.now()
    if (this.seen.size > 5000) this.seen.clear()
    if (now - (this.seen.get(key) ?? 0) < wait) return true
    this.seen.set(key, now); return false
  }

  async act(who: string, what: 'pet' | Gift, where: string) {
    const spent = this.today()
    if (spent.acts >= ACTS || this.tooSoon(`${who} ${what === 'pet' ? 'pet' : 'gift'}`, what === 'pet' ? 2000 : 600_000)) return { ok: false, ...this.now() }
    spent.acts++
    const s = settle(this.life, Date.now())
    this.life = what === 'pet' ? pet(s) : give(s, what, where)
    await this.ctx.storage.put({ life: this.life, spent: this.spent })
    // A present is worth getting up for, unless he's asleep.
    if (what !== 'pet' && !this.thinking && !asleep(this.life)) {
      const next = Math.max(Date.now() + 1500, this.life.since + PATIENCE)
      if (next < this.life.until) await this.ctx.storage.setAlarm(next)
    }
    return { ok: true, ...this.now() }
  }
}

const cat = (env: Env) => env.CAT.get(env.CAT.idFromName('cat'))
// Country only, and only for presents: "A visitor in Japan left you a fish."
const country = (code: unknown) => {
  if (typeof code !== 'string' || !/^[A-Z]{2}$/.test(code) || code === 'XX') return ''
  try { const n = new Intl.DisplayNames(['en'], { type: 'region' }).of(code); return n && n !== code ? ` in ${n}` : '' } catch { return '' }
}

export default {
  async fetch(req: Request, env: Env) {
    const origin = req.headers.get('Origin') ?? '', known = env.ORIGINS.split(' ').includes(origin)
    const headers: Record<string, string> = { 'Cache-Control': 'no-store', 'Vary': 'Origin', 'X-Content-Type-Options': 'nosniff' }
    if (known) Object.assign(headers, { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Max-Age': '86400' })
    const reply = (body: unknown, status = 200) => Response.json(body, { status, headers })
    const path = new URL(req.url).pathname
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    if (req.method === 'GET' && path === '/now') return reply(await cat(env).now())
    const what = path.slice(1), isGift = (GIFTS as readonly string[]).includes(what)
    if (req.method === 'POST' && (what === 'pet' || isGift)) {
      if (!known) return reply({ error: 'Visit him on the website.' }, 403)
      return reply(await cat(env).act(req.headers.get('CF-Connecting-IP') ?? '', what as 'pet' | Gift, country(req.cf?.country)))
    }
    return reply({ error: 'Nothing here.' }, 404)
  },
  /** Every quarter of an hour, in case an alarm ever goes missing. */
  async scheduled(_: ScheduledController, env: Env) { await cat(env).wake() },
} satisfies ExportedHandler<Env>
