import { useEffect, useRef, type MouseEvent } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { LINKS } from '../data/links'
import Trail from './Trail'
import { Door } from '../world/Door'
import Trip from '../world/Trip'
import { ROADS, travel, type Page } from '../world/travel'

const TITLES: Record<string, string> = {
  '/work': 'Work',
  '/videos': 'Videos',
  '/games': 'Games',
  '/art': 'Art',
  '/writing': 'Writing',
  '/learning': 'Learning',
  '/cat': 'Buji the cat',
  '/from-scratch': 'From scratch',
  '/architect': 'Architect’s path',
  '/robots': 'Robot school',
  '/edge': 'Tiny AI',
  '/blog/llm-raspberry-pi-zero-2w': 'Running a Local LLM on a Raspberry Pi Zero 2 W',
  '/blog/why-4-cores-arent-4x-faster': 'Why 4 Cores Aren’t 4x Faster',
}

const LEARNING = ['from-scratch', 'architect', 'robots', 'edge']

function Layout() {
  const { pathname } = useLocation()
  const box = useRef<HTMLDivElement>(null)
  const home = !(pathname in TITLES) || pathname === '/learning'
  const page = home ? '' : pathname.split('/')[1]

  useEffect(() => {
    window.scrollTo(0, 0)
    const page = TITLES[pathname]
    document.title = page ? `${page} | Adil Mubashir Chaudhry` : 'Adil Mubashir Chaudhry | AI, games and a lot of clouds'
  }, [pathname])

  // Any link to one of these pages, wherever it is, takes the scenic route. New tabs still work as usual.
  const ride = (e: MouseEvent) => {
    const a = (e.target as Element).closest('a')
    const kind = (['work', 'videos', 'games', 'art', 'writing', 'robots', 'edge'] as Page[]).find((k) => a?.getAttribute('href') === `#${ROADS[k]}`)
    if (!kind || pathname === ROADS[kind] || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault(); travel(kind)
  }

  return (
    <>
    <div className={page ? `page on-${page}` : 'page'} ref={box} onClickCapture={ride}>
      <header className={home ? 'top over' : 'top'}>
        <div className="wrap">
          <Door kind="home" className="name">Adil Mubashir</Door>
          <nav aria-label="Site">
            <NavLink to="/work">Work</NavLink>
            <NavLink to="/videos">Videos</NavLink>
            <NavLink to="/games">Games</NavLink>
            <NavLink to="/art">Art</NavLink>
            <NavLink to="/writing">Writing</NavLink>
            <NavLink to="/learning" className={({ isActive }) => (isActive || LEARNING.includes(page) ? 'active' : '')}>Learning</NavLink>
            <NavLink to="/cat">Cat</NavLink>
          </nav>
        </div>
      </header>
      <main id="main" data-page={page}><Outlet /></main>
      <footer className="night">
        <div className="wrap">
          <h2>Come say hello</h2>
          <p>About AI, tiny hardware, games or paint.</p>
          <a className="mail" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          <ul>
            <li><a href={LINKS.linkedin}>LinkedIn</a></li>
            <li><a href={LINKS.github}>GitHub</a></li>
            <li><a href={LINKS.youtube}>YouTube</a></li>
            <li><a href={LINKS.instagram}>Instagram</a></li>
            <li><a href={LINKS.studio}>Save &amp; Quit</a></li>
          </ul>
        </div>
      </footer>
      {!home && page !== 'cat' && <Trail key={pathname} page={page} />}
    </div>
    <Trip page={box} />
    </>
  )
}

export default Layout
