import { BackCover, Cover } from './Covers.jsx'
import OpenerPage from './OpenerPage.jsx'
import {
  BeyondPage,
  CasePairPage,
  ContactPage,
  EducationPage,
  ExperienceOpeningPage,
  IntroPage,
  SkillsPage,
  WorkIntroPage,
} from './ContentPages.jsx'

// A book spread is two facing pages. Every spread belongs to one chapter.
const spreads = [
  { chapter: 0, left: <OpenerPage chapter={0} />, right: <IntroPage /> },
  { chapter: 1, left: <OpenerPage chapter={1} />, right: <EducationPage /> },
  { chapter: 2, left: <OpenerPage chapter={2} />, right: <ExperienceOpeningPage /> },
  { chapter: 3, left: <OpenerPage chapter={3} />, right: <SkillsPage /> },
  { chapter: 4, left: <OpenerPage chapter={4} />, right: <WorkIntroPage /> },
  { chapter: 4, left: <CasePairPage indexes={[0, 1]} />, right: <CasePairPage indexes={[2, 3]} /> },
  { chapter: 5, left: <OpenerPage chapter={5} />, right: <BeyondPage /> },
  { chapter: 6, left: <OpenerPage chapter={6} />, right: <ContactPage /> },
]

/**
 * Flat list of physical pages. Index 0 is the front cover, the last index the back cover,
 * and the pages between come in left/right pairs: [1,2] is the first spread, [3,4] the second.
 */
export function buildPages() {
  const pages = [{ key: 'cover', chapter: null, cover: true, node: <Cover /> }]

  spreads.forEach((s, i) => {
    pages.push({ key: `s${i}-left`, chapter: s.chapter, node: s.left })
    pages.push({ key: `s${i}-right`, chapter: s.chapter, node: s.right })
  })

  pages.push({ key: 'back', chapter: null, cover: true, node: <BackCover /> })

  let folio = 0
  pages.forEach((p) => {
    if (!p.cover) p.folio = ++folio
  })

  // First physical page of each chapter, for the contents sheet.
  const chapterStart = []
  pages.forEach((p, i) => {
    if (p.chapter != null && chapterStart[p.chapter] === undefined) chapterStart[p.chapter] = i
  })

  return { pages, chapterStart }
}
