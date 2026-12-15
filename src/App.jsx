import { useEffect, useRef, useState } from 'react'
import Book from './components/Book/Book.jsx'
import ContentsSheet from './components/chrome/ContentsSheet.jsx'
import ReaderBar from './components/chrome/ReaderBar.jsx'
import TopBar from './components/chrome/TopBar.jsx'
import { buildPages } from './components/pages/buildPages.jsx'
import { chapters } from './data/resume.js'
import { useMediaQuery, usePrefersReducedMotion } from './hooks/useMediaQuery.js'

const { pages, chapterStart } = buildPages()

export default function App() {
  const bookRef = useRef(null)
  const single = useMediaQuery('(max-width: 820px)')
  const reducedMotion = usePrefersReducedMotion()
  const mode = single ? 'single' : 'double'

  const [view, setView] = useState({ pos: 0, maxPos: 1, visible: [0] })
  const [indexOpen, setIndexOpen] = useState(false)

  const chapter = view.visible.map((i) => pages[i]?.chapter).find((c) => c != null) ?? null

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea')) return
      if (e.key === 'ArrowRight') bookRef.current?.next()
      if (e.key === 'ArrowLeft') bookRef.current?.prev()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const goToChapter = (i) => {
    setIndexOpen(false)
    bookRef.current?.goToPage(chapterStart[i])
  }

  return (
    <div className="app">
      <TopBar
        label={
          chapter == null
            ? 'An interactive storybook'
            : `Reading · Chapter ${chapters[chapter].numeral}`
        }
        showIndex={view.pos > 0}
        indexOpen={indexOpen}
        onToggleIndex={() => setIndexOpen((o) => !o)}
        onHome={() => bookRef.current?.toStart()}
      />
      <ContentsSheet
        open={indexOpen}
        current={chapter}
        onSelect={goToChapter}
        onClose={() => setIndexOpen(false)}
      />

      <main className="reader">
        <Book
          key={mode}
          ref={bookRef}
          pages={pages}
          mode={mode}
          initialPage={view.visible[0] ?? 0}
          reducedMotion={reducedMotion}
          onChange={setView}
        />
      </main>

      <ReaderBar
        pos={view.pos}
        maxPos={view.maxPos}
        chapter={chapter}
        onPrev={() => bookRef.current?.prev()}
        onNext={() => bookRef.current?.next()}
        onRestart={() => bookRef.current?.toStart()}
      />
    </div>
  )
}
