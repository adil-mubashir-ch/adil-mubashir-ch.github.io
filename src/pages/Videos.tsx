import { PageHead, VideoCard } from '../components/Bits'
import { GROUPS, LATEST } from '../data/videos'
import { LINKS } from '../data/links'

function Videos() {
  return (
    <>
      <PageHead title="Fit & Predict" colors={['#f9d45c', '#7fae3c', '#e4628c', '#16264a']}>
        My YouTube channel about AI on very small, very cheap computers. I build the thing, measure it, and show you where it breaks. <a href={LINKS.youtube}>Watch on YouTube</a>.
      </PageHead>
      <section className="wrap block">
        <h2>Latest video</h2>
        <VideoCard video={LATEST[0]} big />
      </section>
      {GROUPS.map((g) => (
        <section className="wrap block" key={g.title}>
          <h2>{g.title}</h2>
          <p className="lead">{g.text}</p>
          <div className="videos">{g.videos.map((v) => <VideoCard key={v.id} video={v} />)}</div>
        </section>
      ))}
    </>
  )
}

export default Videos
