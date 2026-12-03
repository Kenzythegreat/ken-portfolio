import Reveal from './Reveal.jsx'

const LIVE_URL = 'https://content-schedule-studio.vercel.app'

const STEPS = [
  { n: '01', title: 'Capture', text: 'Every idea goes in the moment it lands. No fields required to start.' },
  { n: '02', title: 'Shape', text: 'Add the caption, on-screen text, platforms and date as the idea takes form.' },
  { n: '03', title: 'Recap', text: 'After it posts, log what worked, so the next plan is based on results.' },
]

const VIEWS = [
  { name: 'Board', text: 'Drag ideas from Idea to Drafting, Scheduled and Posted.' },
  { name: 'Calendar', text: 'A monthly view, color-coded by status, to plan the week.' },
  { name: 'List', text: 'A sortable table when you need the details at once.' },
]

const HELPS = [
  'No more scattered docs and spreadsheets. Every post, caption and date lives in one workspace.',
  'Approvals are one click, Approve or Revise, so nothing waits in a long email thread.',
  'Reminders go out the day before a post is due, so posting stays consistent.',
  'The recap shows which content worked, so the next calendar is built on results.',
  'Everything exports to CSV, so your content plan is never locked in.',
]

export default function ContentStudio() {
  return (
    <section className="cs">
      <div className="wrap">
        <div className="cs__top">
          <Reveal as="div" className="cs__intro">
            <p className="eyebrow">A tool I built</p>
            <h3 className="cs__headline">
              A calmer way to plan <span className="script-accent">what you post.</span>
            </h3>
            <p className="cs__lede">
              Content Studio is a content planning workspace for social media. It takes a post from
              raw idea to scheduled to performance recap, all in one place, so a brand keeps showing
              up every week without the chaos behind it.
            </p>
            <div className="cs__actions">
              <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                Try it live
                <span className="btn__arrow">&#8599;</span>
              </a>
            </div>
          </Reveal>

          <Reveal as="div" delay={120} className="cs__shot">
            <img
              src="/photos/content-studio.png"
              alt="Content Studio board view showing posts moving from Idea to Review, Scheduled and Posted"
              loading="lazy"
            />
          </Reveal>
        </div>

        <div className="cs__grid">
          <Reveal as="div" className="cs__card" delay={0}>
            <p className="eyebrow">How it works</p>
            <ol className="cs__steps">
              {STEPS.map((s) => (
                <li key={s.n}>
                  <span className="cs__num">{s.n}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="cs__views">
              {VIEWS.map((v) => (
                <div key={v.name}>
                  <strong>{v.name}</strong>
                  <span>{v.text}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal as="div" className="cs__card" delay={120}>
            <p className="eyebrow">How it helps you</p>
            <ul className="cs__list">
              {HELPS.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="div" className="cs__card" delay={240}>
            <p className="eyebrow">Why it matters</p>
            <p className="cs__why">
              I manage social media and content calendars for brands every week, so I built the tool
              I wanted for the job. It shows how I work: I notice what slows a team down, then build
              the system that fixes it, instead of working around it.
            </p>
            <p className="cs__why">
              If your content plan lives in five places, I can set up a workflow like this for you,
              or build one around the tools you already use.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
