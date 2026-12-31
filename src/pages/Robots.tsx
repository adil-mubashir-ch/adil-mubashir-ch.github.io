import { Items } from '../learn/Items'
import { Plan, Tally } from '../learn/Plan'
import { useProgress } from '../learn/progress'
import { ALL_ROBOTS, ROBOT_BUILDS, ROBOTS } from '../learn/tracks'
import { Arm } from '../world/Arm'
import { Door } from '../world/Door'

function Robots() {
  const { robots: done, updated } = useProgress()
  const next = ALL_ROBOTS.find((q) => !done[q.id])
  return (
    <>
      <div className="head shop">
        <div className="wrap">
          <div>
            <h1>Robot school</h1>
            <p>I’ve raced a self-driving car and taught a simulated dog to walk. Now I want to learn robotics properly, from the maths of a single joint to robots that learn by watching.</p>
            <Tally all={ALL_ROBOTS} done={done} updated={updated} />
          </div>
          <Arm />
        </div>
      </div>

      <section className="wrap block">
        <h2>The plan</h2>
        <p className="lead">Top to bottom. All of it is free to start, and none of it needs a robot until the very last build.</p>
        <Plan tracks={ROBOTS} done={done} next={next?.id} />
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>What I’ll build with it</h2>
          <p className="lead">Reading isn’t the point. These are, and each one gets a link here when it works.</p>
          <div className="builds"><Items items={ROBOT_BUILDS} done={done} next={next?.id} /></div>
        </div>
      </section>

      <section className="wrap block other">
        <h2>Or get very small</h2>
        <p className="lead">The other half of this is fitting the brain inside the machine.</p>
        <p><Door kind="edge" className="go">Shrink down to tiny AI</Door></p>
      </section>
    </>
  )
}

export default Robots
