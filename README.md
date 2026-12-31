# adil-mubashir-ch.github.io

My personal site: work, videos, games, art and writing. React, TypeScript and Vite.

## Editing

Almost everything you would change lives in `src/data`:

- `work.ts`: jobs, projects, papers, competitions, education
- `certs.ts`: certificates
- `videos.ts`: YouTube videos (the first in `LATEST` is the big one)
- `art.ts`: paintings. Put `<name>.webp` and `<name>-s.webp` in `public/art`
  Then run `python3 scripts/pencil.py` for the pencil version that turns into paint as you scroll
- `src/world/stops.ts`: the words on the cards in the walk on the home page
- `links.ts`: email and social links

The walk itself is in `src/world`: `engine.ts` moves the cat and spreads the paint, `props.ts` draws the things on the ground. `scripts/panorama.py` stitches the paintings into the background and makes the pencil version.

On the other pages, `src/components/Trail.tsx` draws the character that follows your scrolling. `PAGES` at the top picks who and which colours.

## Learning progress

`public/progress.json` is what the four learning pages (`/#/from-scratch`, `/#/architect`, `/#/robots` and `/#/edge`) show. The live site reads it from the `main` branch, so changing it on GitHub is enough: the pages catch up within about five minutes, with no build. Add a line when something is finished, and set `updated`:

```json
{
  "updated": "2027-01-02",
  "cpp": { "c0s": { "done": "2027-01-02", "link": "https://youtu.be/...", "note": "One short public line" } },
  "architect": { "w1q1": { "done": "2027-01-02" } },
  "exams": { "aws-saa": { "done": "2027-06-01", "link": "https://..." } },
  "robots": { "rc1": { "done": "2027-01-05" } },
  "edge": { "ma1": { "done": "2027-01-06" } },
  "scaling": { "sa1": { "done": "2027-01-07" } }
}
```

Only `done` is needed. The ids are in `src/learn/course.ts`, which `scripts/learning.mjs` rebuilds from the course folders. The ids for `robots`, `edge` and `scaling` (the book on the architect page) are in `src/learn/tracks.ts`, which is written by hand.

The trips between pages are drawn by `src/world/Trip.tsx` (black hole, cloud, the jump home) and `src/world/short.ts` (work, videos, games, art, writing) and `src/world/lab.ts` (robots, tiny AI).

## The cat's mind

`/#/cat` shows one cat that everybody shares. Its mind is a small Cloudflare Worker in `mind/`, separate from the site:

- `mind/src/persona.ts`: its name and personality
- `mind/src/life.ts`: its needs, the things it can do and the question put to the language model
- `mind/src/index.ts`: keeps the diary and memories, thinks each time the cat finishes something, looks back over the diary once a day, and answers the site
- `src/world/den.ts` and `src/pages/Cat.tsx` draw it, and `src/world/mind.ts` holds the Worker's address

It stops asking the model at 8,000 neurons a day (the free plan gives 10,000) and carries on by habit until the next day.

In `mind/`: `npm install`, then `npm test`, `npm run dev` (no login or AI needed) and `npm run deploy`.

## Running and publishing

- `npm run dev` runs it locally
- `npm run deploy` builds it and pushes the result to the `gh-pages` branch, which is what GitHub Pages serves
