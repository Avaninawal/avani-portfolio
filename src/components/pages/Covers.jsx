import { useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Monogram from '../ui/Monogram.jsx'

gsap.registerPlugin(useGSAP, SplitText)

export function Cover() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create('.cover__name', { type: 'chars', aria: 'none' })
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.from('.cover__seal', { opacity: 0, scale: 0.85, duration: 0.9 }, 0.1)
          .from(split.chars, { opacity: 0, yPercent: 60, duration: 0.8, stagger: 0.05 }, 0.3)
          .from('.cover__fade', { opacity: 0, y: 10, duration: 0.7, stagger: 0.12 }, 0.7)
        return () => split.revert()
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div className="cover" ref={root}>
      <div className="cover__inner">
        <Monogram className="cover__seal" ticks />
        <h1 className="cover__name">
          <span>Avani</span>
          <span>Nawal</span>
        </h1>
        <p className="cover__sub cover__fade">The Story of Avani</p>
        <p className="cover__role cover__fade">
          AI Engineer · Creator
          <br />
          Explorer
        </p>
        <p className="cover__vol cover__fade">Vol. I · The First Edition</p>
      </div>
    </div>
  )
}

export function BackCover() {
  return (
    <div className="cover cover--back">
      <div className="cover__inner">
        <Monogram className="cover__seal" ticks />
        <p className="cover__sub">The End</p>
        <p className="cover__role">
          Thank you for reading.
          <br />
          Every story has a next chapter.
        </p>
      </div>
    </div>
  )
}
