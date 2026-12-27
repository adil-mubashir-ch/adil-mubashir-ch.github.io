import { PageHead } from '../components/Bits'
import { LINKS } from '../data/links'

function Games() {
  return (
    <div className="games">
      <PageHead title="Save & Quit" colors={['#ffb25a', '#17b0a0', '#ff8a3c', '#fff6e4']}>
        My tiny game studio. A level takes about two minutes, so there is always a good place to stop. <a href={LINKS.studio}>Visit the studio</a>.
      </PageHead>
      <section className="wrap game">
        <video controls playsInline preload="none" poster="/games/last-barricade.webp" aria-label="Gameplay from Last Barricade">
          <source src={`${LINKS.studio}media/last-barricade.mp4`} type="video/mp4" />
        </video>
        <div>
          <h2><img src="/games/last-barricade-logo.webp" width="943" height="326" alt="Last Barricade" /></h2>
          <p>You are Rook, and everyone else is leaving. Duck behind the sandbags, lean out, and hold the line until the last boat has gone.</p>
          <p>A third-person cover shooter for Android that also runs in a browser tab. It has 36 levels, 35 guns and 11 bosses, one of them a train. It isn’t out yet.</p>
        </div>
      </section>
      <section className="wrap logs">
        <h2>Devlogs</h2>
        <ul>
          <li><a href={`${LINKS.studio}#devlogs`}><img src="/games/devlog-2.webp" width="720" height="480" alt="" loading="lazy" />A cover shooter that lives in a tab</a></li>
          <li><a href={`${LINKS.studio}#devlogs`}><img src="/games/devlog-1.webp" width="720" height="480" alt="" loading="lazy" />The last one holding the harbour</a></li>
        </ul>
        <p>New ones go up on the <a href={LINKS.studioYoutube}>studio’s YouTube channel</a>.</p>
      </section>
    </div>
  )
}

export default Games
