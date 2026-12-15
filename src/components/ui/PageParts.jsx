// Small building blocks shared by every page, so the typography stays one system.

// The page sheet. `scale` nudges the text size so a light page fills out and a dense one fits.
export function Page({ scale = 1, className = '', children }) {
  return (
    <div className={`page ${className}`.trim()} style={{ '--scale': scale }}>
      {children}
    </div>
  )
}

export function Kicker({ children }) {
  return <p className="kicker">{children}</p>
}

export function Heading({ children }) {
  return <h2 className="display">{children}</h2>
}

export function Rule() {
  return (
    <div className="rule" aria-hidden="true">
      <svg viewBox="0 0 12 12" width="12" height="12">
        <path d="M6 0l1.4 4.6L12 6l-4.6 1.4L6 12 4.6 7.4 0 6l4.6-1.4z" fill="currentColor" />
      </svg>
    </div>
  )
}

export function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  )
}

export function Job({ job }) {
  return (
    <article className="job">
      <p className="job__when">{job.when}</p>
      <h3 className="job__title">{job.title}</h3>
      <p className="job__org">{job.org}</p>
      <ul className="job__list">
        {job.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </article>
  )
}
