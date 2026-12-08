import Reveal from '../Reveal.jsx'

const Hl = ({ children }) => <span className="hl">{children}</span>

export default function Intro() {
  return (
    <section id="about" className="intro2">
      <div className="intro2__body">
        <Reveal as="p">
          For 7 years I&rsquo;ve worked <Hl>behind the scenes for US businesses</Hl>. I plan and run cold email
          campaigns that get <Hl>real replies</Hl>, manage inboxes so warm leads turn into{' '}
          <Hl>booked calls</Hl>, and keep email infrastructure healthy so messages land in the inbox, not spam.
        </Reveal>
        <Reveal as="p" delay={80}>
          I also automate the busywork with <Hl>Claude, Make and Airtable</Hl>: replies that route themselves to
          Slack, lead tracking that updates itself, and a content-planning app I built myself. And I check every AI
          output before it goes anywhere, because <Hl>looks done and is done aren&rsquo;t the same thing</Hl>.
        </Reveal>
        <Reveal as="p" delay={160}>
          I started working at 17 with a laptop and a willingness to learn fast. In 2026 I was named a{' '}
          <Hl>top performer two quarters in a row</Hl>. Outside work, I&rsquo;m usually planning my next trip with a
          matcha in hand. If you want someone who treats your business like it&rsquo;s theirs to protect,{' '}
          <Hl>let&rsquo;s talk</Hl>.
        </Reveal>
      </div>
    </section>
  )
}
