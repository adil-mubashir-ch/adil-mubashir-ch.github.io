import { PageHead, Papers, Posts } from '../components/Bits'

function Writing() {
  return (
    <>
      <PageHead title="Writing" colors={['#e4628c', '#d9a6dd', '#4a9fe8', '#5c8a2c']}>
        Longer notes on running AI where it doesn’t quite fit, and the papers that came out of my research.
      </PageHead>
      <section className="wrap block"><h2>Blog</h2><Posts /></section>
      <section className="wrap block"><h2>Papers</h2><Papers /></section>
    </>
  )
}

export default Writing
