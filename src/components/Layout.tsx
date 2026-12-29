import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { LINKS } from '../data/links'
import Trail from './Trail'

const TITLES: Record<string, string> = {
  '/work': 'Work',
  '/videos': 'Videos',
  '/games': 'Games',
  '/art': 'Art',
  '/writing': 'Writing',
  '/blog/llm-raspberry-pi-zero-2w': 'Running a Local LLM on a Raspberry Pi Zero 2 W',
  '/blog/why-4-cores-arent-4x-faster': 'Why 4 Cores Aren’t 4x Faster',
}

function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    const page = TITLES[pathname]
    document.title = page ? `${page} | Adil Mubashir Chaudhry` : 'Adil Mubashir Chaudhry | AI, games and a lot of clouds'
  }, [pathname])

  return (
    <>
      <header className={pathname in TITLES ? 'top' : 'top over'}>
        <div className="wrap">
          <Link className="name" to="/">Adil Mubashir</Link>
          <nav aria-label="Site">
            <NavLink to="/work">Work</NavLink>
            <NavLink to="/videos">Videos</NavLink>
            <NavLink to="/games">Games</NavLink>
            <NavLink to="/art">Art</NavLink>
            <NavLink to="/writing">Writing</NavLink>
          </nav>
        </div>
      </header>
      <main id="main" data-page={pathname.split('/')[1]}><Outlet /></main>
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
      {pathname in TITLES && <Trail key={pathname} page={pathname.split('/')[1]} />}
    </>
  )
}

export default Layout
