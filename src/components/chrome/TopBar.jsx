import Monogram from '../ui/Monogram.jsx'
import './chrome.css'

export default function TopBar({ label, indexOpen, onHome, onToggleIndex, showIndex }) {
  return (
    <header className="topbar">
      <button
        type="button"
        className="topbar__mark"
        onClick={onHome}
        aria-label="Avani Nawal, back to the cover"
      >
        <Monogram />
        <span>AVANI NAWAL</span>
      </button>
      <p className="topbar__label" aria-live="polite">
        {label}
      </p>
      <div className="topbar__right">
        {showIndex && (
          <button
            type="button"
            className="link-btn"
            aria-expanded={indexOpen}
            aria-controls="contents-sheet"
            onClick={onToggleIndex}
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M4 6h16M4 12h16M4 18h10" />
            </svg>
            <span>Contents</span>
          </button>
        )}
      </div>
    </header>
  )
}
