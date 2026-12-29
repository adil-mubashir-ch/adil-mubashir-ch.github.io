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

## Running and publishing

- `npm run dev` runs it locally
- `npm run deploy` builds it and pushes the result to the `gh-pages` branch, which is what GitHub Pages serves
