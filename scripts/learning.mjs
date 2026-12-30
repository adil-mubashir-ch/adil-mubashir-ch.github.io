// Rebuilds src/learn/course.ts (titles and summaries) from the two course folders:
// node scripts/learning.mjs <folder that holds from-scratch and architect-path>
import fs from 'node:fs'
import vm from 'node:vm'

const dir = process.argv[2], box = {}
box.window = box; vm.createContext(box)
for (const f of ['from-scratch/content.js', 'from-scratch/basics.js', ...['core', 'ai', 'cloud', 'tools', 'certs'].map((n) => `architect-path/content/${n}.js`)]) vm.runInContext(fs.readFileSync(`${dir}/${f}`, 'utf8'), box)
const { FS, AP } = box

const chapters = FS.chapters.map((c) => ({ name: c.n, text: c.b, demo: c.demo, builds: c.q.map((q) => ({ id: q.id, title: q.t, text: q.see, ...(q.boss && { boss: true }) })) }))
const blocks = ['core', 'ai', 'cloud'].flatMap((track) => AP[track].map((w, i) => ({
  id: w.boss.id.replace(/b$/, ''), track, code: track === 'core' ? String(i + 1) : w.code, name: w.name, text: w.blurb,
  quests: [...w.q, w.boss].map((q) => ({ id: q.id, title: q.t.replace(/^(Final b|B)oss: (.)/, (_, _b, l) => l.toUpperCase()), ...(q === w.boss && { boss: true }) })),
})))
const exams = AP.CERTS.map((c) => ({ id: c.id, by: c.prov, code: c.code, name: c.name, parts: c.dom.map((d) => [d[1], d[2]]) }))

fs.writeFileSync('src/learn/course.ts', `// Made by scripts/learning.mjs. Titles and one-line summaries: the lessons themselves stay private.
export interface Item { id: string; title: string; text?: string; boss?: boolean }
export interface Chapter { name: string; text: string; demo: string; builds: Item[] }
export interface Block { id: string; track: string; code: string; name: string; text: string; quests: Item[] }
/** parts: [weight in the exam, the quests that cover it] */
export interface Exam { id: string; by: string; code: string; name: string; parts: [number, string[]][] }

export const CHAPTERS: Chapter[] = ${JSON.stringify(chapters, null, 1)}
export const ORDER: string[] = ${JSON.stringify(AP.PATH)}
export const BLOCKS: Block[] = ${JSON.stringify(blocks, null, 1)}
export const EXAMS: Exam[] = ${JSON.stringify(exams)}
`)
console.log(chapters.flatMap((c) => c.builds).length, 'builds,', blocks.flatMap((b) => b.quests).length, 'quests,', exams.length, 'exams')
