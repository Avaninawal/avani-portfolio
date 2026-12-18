import { beyond, contactRows, education, intro, jobs, skills, works } from '../../data/resume.js'
import Scene from '../ui/Scene.jsx'
import { Heading, Job, Kicker, Page, Rule, Tags } from '../ui/PageParts.jsx'

export function IntroPage() {
  return (
    <Page scale={1.05}>
      <Kicker>01 / Introduction</Kicker>
      <Heading>Hello, I’m Avani.</Heading>
      <Rule />
      <p className="body">{intro.lede}</p>
      <p className="body">{intro.body}</p>
      <p className="body">{intro.closing}</p>
      <ul className="facts">
        {intro.facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <p className="script script--note">{intro.note}</p>
    </Page>
  )
}

function EduItem({ item }) {
  return (
    <div className="edu">
      <div className="edu__row">
        <h3 className="edu__title">{item.title}</h3>
        <span className="edu__when">{item.when}</span>
      </div>
      {item.lines.map((l) => (
        <p key={l} className="edu__line">
          {l}
        </p>
      ))}
      {item.score && <p className="edu__score">{item.score}</p>}
    </div>
  )
}

export function EducationPage() {
  return (
    <Page scale={0.97}>
      <Kicker>02 / Education</Kicker>
      <Heading>Every journey starts with learning.</Heading>
      <Rule />
      <h4 className="group-title">Formal education</h4>
      {education.formal.map((i) => (
        <EduItem key={i.title} item={i} />
      ))}
      <h4 className="group-title">Continuing education</h4>
      {education.continuing.map((i) => (
        <EduItem key={i.title} item={i} />
      ))}
    </Page>
  )
}

export function ExperienceOpeningPage() {
  return (
    <Page scale={0.88}>
      <Kicker>03 / Experience</Kicker>
      <Heading>From exploring technology to building intelligence.</Heading>
      <Rule />
      <Job job={jobs.deloitte} />
      <Job job={jobs.tcs} />
    </Page>
  )
}

export function SkillsPage() {
  return (
    <Page scale={1.1} className="page--skills">
      <Kicker>04 / Skills</Kicker>
      <Heading>The tools behind the ideas.</Heading>
      <Rule />
      {skills.map((g) => (
        <section key={g.group} className="skill-group">
          <h3 className="label">{g.group}</h3>
          <Tags items={g.items} />
        </section>
      ))}
    </Page>
  )
}

export function WorkIntroPage() {
  return (
    <Page scale={1.14}>
      <Kicker>05 / Selected work</Kicker>
      <Heading>Ideas turned into applications.</Heading>
      <Rule />
      <p className="body">
        Four pieces of work. Turn the page for the problem, my part and the stack.
      </p>
      <ol className="work-list">
        {works.map((w, i) => (
          <li key={w.title}>
            <span className="work-list__n">{String(i + 1).padStart(2, '0')}</span>
            <span>
              <strong className="work-list__title">{w.title}</strong>
              <span className="work-list__short">{w.short}</span>
            </span>
          </li>
        ))}
      </ol>
    </Page>
  )
}

function Case({ index }) {
  const w = works[index]
  return (
    <article className="case">
      <header className="case__head">
        <span className="case__no">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="case__title">{w.title}</h3>
      </header>
      <p className="body">
        <strong>Problem.</strong> {w.problem}
      </p>
      <p className="body">
        <strong>My part.</strong> {w.contribution}
      </p>
      <ol className="flow" aria-label="Flow">
        {w.flow.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <Tags items={w.stack} />
    </article>
  )
}

// Two case studies share one page, one above the other.
export function CasePairPage({ indexes }) {
  return (
    <Page scale={1.08} className="page--cases">
      {indexes.map((i) => (
        <Case key={i} index={i} />
      ))}
    </Page>
  )
}

export function BeyondPage() {
  return (
    <Page scale={0.92} className="page--beyond">
      <Kicker>06 / Beyond the code</Kicker>
      <Heading>Because there’s more to life than code.</Heading>
      <Rule />
      <div className="cards">
        {beyond.map((c) => (
          <figure key={c.title} className={`note-card${c.wide ? ' note-card--wide' : ''}`}>
            <Scene name={c.scene} label={c.title} focus={c.focus} fit={c.fit} bg={c.bg} />
            <figcaption>
              <h3 className="note-card__title">{c.title}</h3>
              <p className="note-card__text">{c.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Page>
  )
}

export function ContactPage() {
  return (
    <Page scale={1.2}>
      <Kicker>07 / Contact</Kicker>
      <Heading>Let’s build the next chapter.</Heading>
      <Rule />
      <p className="lede">
        Open to AI engineering roles and interesting problems, especially where generative AI meets
        real data and real users.
      </p>
      <ul className="contact-list">
        {contactRows.map((r) => (
          <li key={r.label}>
            <a
              href={r.href}
              {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(r.download ? { download: r.download } : {})}
            >
              <span className="contact-list__value">{r.value}</span>
              <span className="contact-list__label">
                {r.label} <span className="contact-list__arrow">{r.arrow}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="script script--note">
        Thank you for reading. The end of this book is only the start.
      </p>
    </Page>
  )
}
