import { useEffect, useRef } from 'react'
import { chapters } from '../../data/resume.js'
import './chrome.css'

export default function ContentsSheet({ open, current, onSelect, onClose }) {
  const sheetRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const buttons = sheetRef.current.querySelectorAll('button')
    buttons[Math.max(0, current ?? 0)]?.focus()

    const onKey = (e) => e.key === 'Escape' && onClose()
    const onClick = (e) => {
      if (
        !sheetRef.current.contains(e.target) &&
        !e.target.closest('[aria-controls="contents-sheet"]')
      ) {
        onClose()
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open, current, onClose])

  return (
    <aside
      id="contents-sheet"
      className="contents"
      ref={sheetRef}
      hidden={!open}
      aria-labelledby="contents-title"
    >
      <h2 id="contents-title">Contents</h2>
      <ol>
        {chapters.map((c, i) => (
          <li key={c.numeral}>
            <button
              type="button"
              aria-current={i === current ? 'true' : undefined}
              onClick={() => onSelect(i)}
            >
              <small>{c.numeral}</small>
              {c.label}
            </button>
          </li>
        ))}
      </ol>
    </aside>
  )
}
