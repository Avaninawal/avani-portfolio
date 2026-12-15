// Line illustrations for chapter openers. One stroke weight, one colour (currentColor).

const ring = <ellipse cx="120" cy="100" rx="96" ry="62" strokeDasharray="1.5 3" />

const drawings = {
  book: (
    <>
      <path d="M120 60c-22-14-50-14-74-6v96c24-8 52-8 74 6 22-14 50-14 74-6V54c-24-8-52-8-74 6z" />
      <path d="M120 60v96" />
      <path
        d="M60 72c14-3 30-3 44 2M60 88c14-3 30-3 44 2M60 104c14-3 30-3 44 2M136 74c14-5 30-5 44-2M136 90c14-5 30-5 44-2M136 106c14-5 30-5 44-2"
        strokeWidth=".8"
      />
    </>
  ),
  leaf: (
    <>
      {ring}
      <path d="M70 128c40-8 74-40 100-82-8 42-40 82-100 82z" />
      <path d="M70 128L150 62" />
    </>
  ),
  stack: (
    <>
      {ring}
      <path d="M120 60l52 36-52 36-52-36z" />
      <circle cx="120" cy="40" r="4" />
      <path d="M68 116l52 26 52-26M68 130l52 26 52-26" strokeWidth=".9" />
    </>
  ),
  code: (
    <>
      <rect x="40" y="48" width="160" height="104" rx="6" />
      <path d="M40 72h160" />
      <circle cx="52" cy="60" r="2" />
      <circle cx="60" cy="60" r="2" />
      <circle cx="68" cy="60" r="2" />
      <path d="M104 100l-16 14 16 14M136 100l16 14-16 14M126 92l-12 32" strokeWidth="1.4" />
    </>
  ),
  peak: (
    <>
      {ring}
      <circle cx="104" cy="76" r="10" />
      <path d="M60 136l50-50 22 22 14-14 34 42z" />
    </>
  ),
  path: (
    <>
      <path d="M40 150c40-60 80-60 120-10s40 40 40 40" />
      <path d="M60 80h120M60 96h80" strokeDasharray="2 4" />
      <circle cx="170" cy="60" r="18" />
    </>
  ),
}

export default function Art({ name, className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
      focusable="false"
    >
      {drawings[name]}
      <path d="M40 180h160" strokeDasharray="2 4" />
    </svg>
  )
}
