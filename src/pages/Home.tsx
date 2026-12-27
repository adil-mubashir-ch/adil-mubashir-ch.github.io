import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Posts, Swatches, VideoCard } from '../components/Bits'
import { DogScene, ShrinkScene } from '../components/Scenes'
import { LATEST } from '../data/videos'
import { ART } from '../data/art'

function Print({ to, label, colors, children }: { to: string; label: string; colors: string[]; children: ReactNode }) {
  return (
    <li>
      <Link className="print" to={to}>
        <span className="peg" aria-hidden="true" />
        <span className="pic">{children}</span>
        <span className="label">{label}</span>
        <Swatches colors={colors} />
      </Link>
    </li>
  )
}

function Home() {
  return (
    <>
      <section className="sky">
        <div className="wrap">
          <h1>AI, games and a&nbsp;lot of clouds</h1>
          <p>I’m Adil, an AI consultant from Lahore. After hours I teach $5 chips new jobs on YouTube, make games, and paint skies like this one.</p>
          <ul className="line">
            <Print to="/work" label="Work" colors={['#1b2a55', '#4a9fe8', '#d9a6dd', '#f5c22f']}><ShrinkScene /></Print>
            <Print to="/videos" label="Videos" colors={['#f9d45c', '#7fae3c', '#e8edf6', '#16264a']}><DogScene /></Print>
            <Print to="/games" label="Games" colors={['#b8395f', '#17b0a0', '#ff8a3c', '#4a1029']}><img src="/games/door-flop.webp" width="450" height="540" alt="" /></Print>
            <Print to="/art" label="Art" colors={['#4fe0f5', '#14ade8', '#55a866', '#ffcf33']}><img src="/art/door-art.webp" width="480" height="576" alt="" /></Print>
          </ul>
        </div>
      </section>

      <section className="wrap day">
        <img className="portrait" src="/adil-photo.png" width="720" height="720" alt="Adil Mubashir Chaudhry" />
        <div>
          <h2>The day job</h2>
          <p>I’m a Senior Consultant in AI and machine learning with KPMG Middle East, where I lead a finance transformation programme and put agentic AI into production.</p>
          <p>Before that I built vision and recommendation systems at VentureDive, and took an MS in Artificial Intelligence at LUMS. My research is about making neural networks much smaller without making them worse.</p>
          <p><Link className="go" to="/work">See my work and papers</Link></p>
        </div>
      </section>

      <section className="wrap bench">
        <h2>New on Fit &amp; Predict</h2>
        <div className="latest">
          <VideoCard video={LATEST[0]} big />
          <div>{LATEST.slice(1).map((v) => <VideoCard key={v.id} video={v} />)}</div>
        </div>
        <p><Link className="go" to="/videos">See what else the chip can do</Link></p>
      </section>

      <section className="studio">
        <div className="wrap">
          <img src="/games/last-barricade.webp" width="1280" height="720" alt="Last Barricade gameplay: a soldier behind sandbags faces a boss called The Ferryman" loading="lazy" />
          <div>
            <h2>I run a tiny game studio</h2>
            <p>It’s called Save &amp; Quit. Our first game, Last Barricade, is a cover shooter for Android and the browser, and it’s still in the making.</p>
            <p><Link className="go" to="/games">Look inside the game</Link></p>
          </div>
        </div>
      </section>

      <section className="sketch">
        <div className="wrap">
          <h2>From the sketchbook</h2>
          <ul>
            {ART.slice(0, 4).map((p) => (
              <li key={p.file}><Link to="/art"><img src={`/art/${p.file}-s.webp`} width={p.w} height={p.h} alt={p.name} loading="lazy" /></Link></li>
            ))}
          </ul>
          <p><Link className="go" to="/art">Open the gallery</Link></p>
        </div>
      </section>

      <section className="wrap block">
        <h2>Writing</h2>
        <Posts />
      </section>
    </>
  )
}

export default Home
