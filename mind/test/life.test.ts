import assert from 'node:assert/strict'
import { test } from 'node:test'
import { answer, asleep, begin, birth, give, habit, kept, known, lahore, lookBack, MOVES, offers, pet, question, settle, thanks, type Life } from '../src/life.ts'

const T = Date.parse('2027-01-01T04:00:00Z'), MIN = 60_000   // nine in the morning in Lahore
const plain = (move: keyof typeof MOVES) => ({ move, because: '', say: '', remember: '' })

test('a month on habit alone: never stuck at zero, sleeps at night, does everything he can', () => {
  let s = birth(T), now = T, nights = 0, sleeps = 0
  const did: Record<string, number> = {}, low = { food: 0, energy: 0, fun: 0, love: 0 }
  let n = 0
  while (now < T + 30 * 1440 * MIN) {
    s = settle(s, now); const id = habit(s, now)
    assert.ok(offers(s, now).includes(id))
    s = begin(s, plain(id), now); did[id] = (did[id] ?? 0) + 1; n++
    for (const k of Object.keys(low) as (keyof typeof low)[]) if (s.needs[k] <= 1) low[k]++
    if (asleep(s)) { sleeps++; const h = lahore(now).hour; if (h >= 19 || h < 6) nights++ }
    assert.ok(s.bowl >= 0); now = s.until
  }
  console.log(`moves a day ${(n / 30).toFixed(0)}`, did, 'near zero', low, `sleeps at night ${nights}/${sleeps}`)
  for (const v of Object.values(low)) assert.ok(v / n < .03)
  assert.ok(n / 30 < 450)
  for (const id of ['eat', 'paint', 'type', 'chase', 'stars', 'clouds', 'post', 'wash']) assert.ok(did[id], id)
})
test('settling in small steps or one big one comes to the same thing', () => {
  const s = begin(birth(T), plain('paint'), T)
  let a: Life = s; for (let i = 1; i <= 30; i++) a = settle(a, T + i * MIN)
  const b = settle(s, T + 30 * MIN)
  for (const k of ['food', 'energy', 'fun', 'love'] as const) assert.ok(Math.abs(a.needs[k] - b.needs[k]) < .01, k)
})
test('worn out means sleep and nothing else', () => {
  const s = { ...birth(T), needs: { food: 50, energy: 3, fun: 50, love: 50 } }
  assert.deepEqual(offers(s, T), ['nap'])
})
test('gifts and strokes', () => {
  let s = birth(T)
  assert.ok(!offers(s, T).includes('fish'))
  s = give(s, 'fish', ' in Japan'); assert.ok(offers(s, T).includes('fish'))
  assert.match(question(s, T, []).user, /A visitor in Japan left you a fish\./)
  assert.equal(begin(s, plain('fish'), T).stock.fish, 0)
  for (let i = 0; i < 20; i++) s = give(s, 'yarn', '')
  assert.equal(s.stock.yarn, 9); assert.ok(s.events.length <= 5)
  s = pet(pet(birth(T))); assert.equal(s.pets, 2); assert.equal(s.events.filter((e) => e.startsWith('Visitors')).length, 1)
})
test('the bowl fills up again each Lahore morning', () => {
  const s = { ...birth(T), bowl: 0, petsToday: 4 }, next = settle(s, T + 1440 * MIN)
  assert.equal(next.bowl, 4); assert.equal(next.petsToday, 0)
})
test('answers from the model', () => {
  const list = offers(birth(T), T), ok = '{"move":"paint","because":"The easel looked lonely.","say":"Art time.","remember":""}'
  assert.equal(answer(ok, list)?.move, 'paint')
  assert.equal(answer('```json\n' + ok + '\n```', list)?.say, 'Art time.')
  assert.equal(answer('{"move":"fly","because":"x"}', list), null)
  assert.equal(answer('{"move":"stars","because":"x"}', list), null)   // it's daytime
  assert.equal(answer('{"move":2,"because":"x"}', list)?.move, list[1]); assert.equal(answer('{"move":99,"because":"x"}', list), null)
  assert.equal(answer('no idea', list), null); assert.equal(answer('', list), null)
  assert.equal(answer('{"move":"paint","because":"see https://x.y"}', list), null)
  assert.equal(answer('{"move":"paint","because":"fine","say":"<b>hi"}', list)?.say, '')
})
test('no loops, and no memory twice', () => {
  let s = birth(T); for (const id of ['paint', 'type', 'wash'] as const) s = begin(s, plain(id), T)
  for (const id of ['paint', 'type', 'wash'] as const) assert.ok(!offers(s, T).includes(id))
  assert.ok(offers(s, T).length >= 3)
  assert.ok(known(['The visitor from Japan gave me a fish.'], 'A visitor from Japan gave me a fish.'))
  assert.ok(!known(['The visitor from Japan gave me a fish.'], 'The robot dog is slower than me.'))
  assert.ok(!known([], 'Boxes are good.'))
})
test('presents that sound alike are different memories', () => {
  const old = ['The visitor in Pakistan left a flower.']
  for (const t of ['The visitor in Germany left a fish.', 'The visitor in Pakistan left a box.', 'A visitor left yarn.', 'The visitor left a fish.', 'I love the flowers by my basket.']) assert.ok(!known(old, t), t)
  assert.ok(known(old, 'A visitor from Pakistan gave me a flower.'))
  assert.ok(known(['The yarn is a monster.'], 'Yarn is a monster!'))
  assert.equal(thanks('yarn', ' in Japan'), 'A visitor in Japan left me some yarn.')
})
test('looking back', () => {
  const q = lookBack([{ at: T, move: 'paint', because: 'It needs blue.' }, { at: T, move: 'nap', because: '' }], ['Boxes are good.'], 3)
  assert.match(q.user, /paint at the easel: It needs blue\./); assert.equal(q.user.match(/^- /gm)?.length, 1)
  assert.deepEqual(kept('```json\n["Blue is my colour.","Boxes are good!","Blue is my colour","See https://x.y",7]\n```', ['Boxes are good.'], 3), ['Blue is my colour.'])
  assert.equal(kept('["One bird.","Two dogs.","Three fish.","Four hats."]', [], 3)?.length, 3)
  assert.deepEqual(kept('[]', [], 3), []); assert.equal(kept('hmm', [], 3), null)
})
