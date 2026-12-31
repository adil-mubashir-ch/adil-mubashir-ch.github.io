import { Link } from 'react-router-dom'
import { Posts, VideoCard } from '../components/Bits'
import Walk from '../world/Walk'
import { LATEST } from '../data/videos'
import { ART } from '../data/art'
import { BLOCKS, CHAPTERS } from '../learn/course'
import { ALL_EDGE, ALL_ROBOTS } from '../learn/tracks'
import { useProgress } from '../learn/progress'
import { Door } from '../world/Door'

function Home({ at }: { at?: string }) {
  const p = useProgress()
  return (
    <>
      <Walk at={at} />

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
        <h2>What I’m learning</h2>
        <p className="lead">Four long roads I’m walking in public. The counts update as I finish things.</p>
        <div className="doors">
          <Door kind="hole" className="door to-hole">
            <strong>C++ from scratch</strong>
            <span>Pictures, physics and a black hole, with every line typed by me.</span>
            <b>{Object.keys(p.cpp).length} of {CHAPTERS.flatMap((c) => c.builds).length} built</b>
          </Door>
          <Door kind="cloud" className="door to-cloud">
            <strong>Architect’s path</strong>
            <span>Databases, queues, Kubernetes, agents and four clouds.</span>
            <b>{Object.keys(p.architect).length} of {BLOCKS.flatMap((x) => x.quests).length} done</b>
          </Door>
          <Door kind="robots" className="door to-robots">
            <strong>Robot school</strong>
            <span>From the maths of one joint to robots that learn by watching.</span>
            <b>{Object.keys(p.robots).length} of {ALL_ROBOTS.length} done</b>
          </Door>
          <Door kind="edge" className="door to-edge">
            <strong>Tiny AI</strong>
            <span>Models that fit on a chip, a Raspberry Pi and an Arduino.</span>
            <b>{Object.keys(p.edge).length} of {ALL_EDGE.length} done</b>
          </Door>
        </div>
      </section>

      <section className="wrap block">
        <h2>Buji lives here</h2>
        <p className="lead">The cat has a name, and a life of its own. When you leave, Buji stays, gets hungry, paints, naps, and keeps a diary about it.</p>
        <p className="lead"><Link className="go" to="/cat">See what Buji is doing</Link></p>
      </section>

      <section className="wrap block">
        <h2>Writing</h2>
        <Posts />
      </section>
    </>
  )
}

export default Home
