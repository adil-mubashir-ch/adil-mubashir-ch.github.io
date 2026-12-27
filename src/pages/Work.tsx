import { PageHead, Papers } from '../components/Bits'
import { AWARDS, EDUCATION, JOBS, PROJECTS } from '../data/work'
import { CERTS } from '../data/certs'
import { LINKS } from '../data/links'

function Work() {
  return (
    <>
      <PageHead title="Work" colors={['#1b2a55', '#4a9fe8', '#d9a6dd', '#f5c22f']}>
        I design AI systems and get them into production: agents, computer vision, recommenders, and models small enough to run almost anywhere. More on <a href={LINKS.linkedin}>LinkedIn</a>.
      </PageHead>

      <section className="wrap block">
        <h2>Experience</h2>
        <ul className="rows">
          {JOBS.map((j) => (
            <li key={j.role}>
              <p className="side">{j.period}</p>
              <div>
                <h3>{j.role}</h3>
                <p className="where">{j.company}</p>
                {j.note && <p className="quiet">{j.note}</p>}
                <ul className="points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <p className="quiet">{j.tools}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block">
        <h2>Papers</h2>
        <Papers />
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>Projects</h2>
          <ul className="projects">
            {PROJECTS.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <p className="quiet">{p.tools}</p>
                {p.link && <p><a href={p.link}>{p.linkText}<span className="sr">: {p.name}</span></a></p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap block">
        <h2>Competitions</h2>
        <ul className="rows">
          {AWARDS.map((a) => (
            <li key={a.title}>
              <p className="side">{a.meta}</p>
              <div><h3>{a.link ? <a href={a.link}>{a.title}</a> : a.title}</h3><p>{a.text}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block">
        <h2>Education</h2>
        <ul className="rows">
          {EDUCATION.map((e) => (
            <li key={e.title}><p className="side">{e.meta}</p><div><h3>{e.title}</h3><p>{e.text}</p></div></li>
          ))}
        </ul>
        <h3 className="certs-title">Certificates</h3>
        <div className="certs">
          {CERTS.map((g) => (
            <details key={g.issuer}>
              <summary>{g.issuer} <span>({g.items.length})</span></summary>
              <ul>{g.items.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}

export default Work
