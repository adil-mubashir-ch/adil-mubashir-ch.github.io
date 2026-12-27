import type { ReactNode } from 'react'
import type { Video } from '../data/videos'
import { PAPERS } from '../data/work'
import { POSTS } from '../data/posts'
import { Link } from 'react-router-dom'

export function Swatches({ colors }: { colors: string[] }) {
  return <span className="swatches" aria-hidden="true">{colors.map((c) => <i key={c} style={{ background: c }} />)}</span>
}

export function PageHead({ title, colors, children }: { title: string; colors: string[]; children: ReactNode }) {
  return (
    <div className="head">
      <div className="wrap">
        <h1>{title}</h1>
        <p>{children}</p>
        <Swatches colors={colors} />
      </div>
    </div>
  )
}

const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`

export function VideoCard({ video, big = false }: { video: Video; big?: boolean }) {
  return (
    <a className={big ? 'video big' : 'video'} href={watch(video.id)}>
      <img
        src={`https://i.ytimg.com/vi/${video.id}/${big ? 'maxresdefault' : 'mqdefault'}.jpg`}
        width={big ? 1280 : 320} height={big ? 720 : 180} alt="" loading="lazy"
      />
      <span><strong>{video.title}</strong><small>{video.text}</small></span>
    </a>
  )
}

export function Papers() {
  return (
    <ul className="rows">
      {PAPERS.map((p) => (
        <li key={p.link}>
          <p className="side">{p.meta}</p>
          <div>
            <h3><a href={p.link}>{p.title}</a></h3>
            <p>{p.text}</p>
            <p className="quiet">{p.authors}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Posts() {
  return (
    <ul className="rows">
      {POSTS.map((p) => (
        <li key={p.to}>
          <p className="side">{p.date}</p>
          <div>
            <h3><Link to={p.to}>{p.title}</Link></h3>
            <p>{p.text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
