import { chapters } from '../../data/resume.js'
import './chrome.css'

const Arrow = ({ dir }) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    {dir === 'left' ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
  </svg>
)

export default function ReaderBar({ pos, maxPos, chapter, onPrev, onNext, onRestart }) {
  const atStart = pos === 0
  const atEnd = pos === maxPos

  return (
    <footer className="readerbar">
      <button type="button" className="nav-btn nav-btn--prev" onClick={onPrev} disabled={atStart}>
        <Arrow dir="left" />
        <span>Previous</span>
      </button>

      <div className="readerbar__progress">
        <span>
          {atStart || atEnd || chapter == null
            ? atStart
              ? 'Cover'
              : 'The end'
            : `Chapter ${String(chapter + 1).padStart(2, '0')} of ${String(chapters.length).padStart(2, '0')}`}
        </span>
        <div className="readerbar__bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${maxPos ? pos / maxPos : 0})` }} />
        </div>
      </div>

      {atStart ? (
        <button type="button" className="cta" onClick={onNext}>
          Open my story
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </button>
      ) : atEnd ? (
        <button type="button" className="nav-btn nav-btn--next" onClick={onRestart}>
          <span>Back to cover</span>
          <Arrow dir="right" />
        </button>
      ) : (
        <button type="button" className="nav-btn nav-btn--next" onClick={onNext}>
          <span>Next page</span>
          <Arrow dir="right" />
        </button>
      )}
    </footer>
  )
}
