import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import gsap from 'gsap'
import { Observer } from 'gsap/Observer'
import { useGSAP } from '@gsap/react'
import Face from './Face.jsx'
import './Book.css'

gsap.registerPlugin(useGSAP, Observer)

/*
 * How the book works
 * ------------------
 * The book is a stack of "leaves". A leaf is one sheet of paper with a front and a back, hinged
 * on the spine. `pos` is the number of leaves that have been turned over to the left.
 *
 *  double mode (desktop): leaf j has front = pages[2j], back = pages[2j + 1].
 *      pos 0            -> closed, front cover centred
 *      pos 1 .. n - 1   -> open spread: left = pages[2pos - 1], right = pages[2pos]
 *      pos n            -> closed, back cover centred
 *  single mode (phone): leaf j has only a front, pages[j], and one page is shown at a time.
 */

const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, i) => from + i)

/*
 * Page curl
 * ---------
 * While a leaf is in the air it is swapped for a "rig": a chain of thin strips, each hinged on
 * the edge of the one before it, holding clones of the two faces. Tilting every strip a little
 * more than the last bends the paper into a curve. The rig exists only during the turn, so the
 * resting book keeps its single, interactive copy of every page.
 */
const BEND = 34 // degrees of total bend across the page at the middle of a turn

function buildRig(leaf, strips) {
  const W = leaf.offsetWidth
  const H = leaf.offsetHeight
  const s = W / strips
  const [front, back] = leaf.querySelectorAll(':scope > .face')

  const el = (cls, parent) => {
    const d = document.createElement('div')
    d.className = cls
    parent?.append(d)
    return d
  }
  const side = (cls, parent, source, left) => {
    const clip = el(`curl__side ${cls}`, parent)
    const page = el('curl__page', clip)
    page.style.cssText = `left:${left}px;width:${W}px;height:${H}px`
    if (source) {
      const copy = source.cloneNode(true)
      copy.removeAttribute('inert')
      page.append(copy)
    }
  }

  const root = el('curl')
  root.setAttribute('aria-hidden', 'true')
  const list = []
  let parent = root
  for (let i = 0; i < strips; i++) {
    const w = s + (i < strips - 1 ? 1 : 0) // 1px overlap hides the seams
    const strip = el('curl__strip', parent)
    strip.style.cssText = `left:${i ? s : 0}px;width:${w}px;height:${H}px`
    side('curl__side--front', strip, front, -i * s)
    side('curl__side--back', strip, back, w - W + i * s)
    list.push(strip)
    parent = strip
  }

  // Bend weights grow toward the free edge, so the paper curves like a real page.
  const raw = list.map((_, i) => i + 1)
  const total = raw.reduce((a, b) => a + b, 0)
  leaf.append(root)
  leaf.classList.add('is-curling')
  return { root, strips: list, weights: raw.map((r) => r / total) }
}

function bendRig(rig, dir, p) {
  const k = Math.sin(Math.PI * p)
  let sum = 0
  rig.strips.forEach((strip, i) => {
    const d = dir * BEND * k * rig.weights[i]
    const before = Math.min(1, Math.abs(sum) / BEND)
    sum += d
    strip.style.transform = `rotateY(${d.toFixed(3)}deg)`
    // Shade runs from the value at this strip's hinge to the value at its free edge, so the
    // darkening is continuous across strips instead of stepping.
    strip.style.setProperty('--b0', before.toFixed(3))
    strip.style.setProperty('--b1', Math.min(1, Math.abs(sum) / BEND).toFixed(3))
  })
}

export default function Book({ pages, mode, initialPage = 0, reducedMotion, onChange, ref }) {
  const double = mode === 'double'
  const leafCount = double ? pages.length / 2 : pages.length
  const maxPos = double ? leafCount : leafCount - 1
  const startPos = double ? Math.ceil(initialPage / 2) : initialPage

  const [pos, setPos] = useState(startPos)
  const posRef = useRef(startPos)
  const busyRef = useRef(false)
  const timelineRef = useRef(null)
  const onChangeRef = useRef(onChange)

  const rootRef = useRef(null)
  const stageRef = useRef(null)
  const boardL = useRef(null)
  const boardR = useRef(null)
  const castL = useRef(null)
  const castR = useRef(null)
  const leafEls = useRef([])
  const rigs = useRef(new Map())

  useEffect(() => {
    onChangeRef.current = onChange
  })

  const visibleOf = (p) =>
    double
      ? [p > 0 ? 2 * p - 1 : null, p < leafCount ? 2 * p : null].filter((i) => i !== null)
      : [p]

  const shiftFor = (p) => {
    if (!double) return 0
    if (p === 0) return -25
    if (p === leafCount) return 25
    return 0
  }

  // Covers are stiff; every other sheet can bend.
  const bends = (j) => {
    const front = pages[double ? 2 * j : j]
    const back = double ? pages[2 * j + 1] : null
    return !front.cover && !back?.cover
  }

  function dropRig(j) {
    const rig = rigs.current.get(j)
    if (!rig) return
    rig.root.remove()
    leafEls.current[j]?.classList.remove('is-curling')
    rigs.current.delete(j)
  }

  // Put every leaf, board and shadow straight into the resting state for `p`, no animation.
  function setRest(p) {
    ;[...rigs.current.keys()].forEach(dropRig)
    leafEls.current.forEach((el, j) => {
      const turned = j < p
      gsap.set(el, { rotationY: turned ? -180 : 0, z: 0, zIndex: turned ? j + 1 : leafCount - j })
      el.style.setProperty('--p', turned ? 1 : 0)
    })
    gsap.set(stageRef.current, { xPercent: shiftFor(p) })
    if (double) {
      gsap.set(boardL.current, { scaleX: p === 0 ? 0 : 1 })
      gsap.set(boardR.current, { scaleX: p === leafCount ? 0 : 1 })
    }
    gsap.set([castL.current, castR.current], { opacity: 0 })
  }

  function commit(p) {
    posRef.current = p
    setPos(p)
    onChangeRef.current?.({ pos: p, maxPos, visible: visibleOf(p) })
  }

  // One leaf swinging over the spine. `p` runs 0 (flat on the right) to 1 (flat on the left).
  function flipLeaf(j, dir, duration, lead, strips) {
    const el = leafEls.current[j]
    const state = { p: dir > 0 ? 0 : 1 }

    const apply = (p) => {
      gsap.set(el, { rotationY: -180 * p, z: Math.sin(Math.PI * p) * 34 })
      el.style.setProperty('--p', p.toFixed(4))
      const rig = rigs.current.get(j)
      if (rig) bendRig(rig, dir, p)
      if (lead && double) {
        const bell = Math.sin(Math.PI * p)
        castR.current.style.opacity = (0.5 * bell * (1 - p)).toFixed(3)
        castL.current.style.opacity = (0.5 * bell * p).toFixed(3)
      }
    }

    return gsap.to(state, {
      p: dir > 0 ? 1 : 0,
      duration,
      ease: 'power2.inOut',
      onStart: () => {
        gsap.set(el, { zIndex: 200 + (dir > 0 ? j : leafCount - j) })
        if (strips && bends(j)) rigs.current.set(j, buildRig(el, strips))
      },
      onUpdate: () => apply(state.p),
      onComplete: () => dropRig(j),
    })
  }

  function turnTo(target) {
    const to = gsap.utils.clamp(0, maxPos, target)
    const from = posRef.current
    if (busyRef.current || to === from) return

    if (reducedMotion) {
      setRest(to)
      commit(to)
      return
    }

    const dir = Math.sign(to - from)
    const leaves = dir > 0 ? range(from, to) : range(to, from).reverse()
    const n = leaves.length
    const duration = n === 1 ? 1.3 : 0.95
    const gap = n === 1 ? 0 : Math.min(0.14, 1.1 / n)
    const end = (n - 1) * gap + duration

    busyRef.current = true
    const tl = gsap.timeline({
      onComplete: () => {
        busyRef.current = false
        setRest(to)
        commit(to)
      },
    })
    timelineRef.current = tl

    // Long jumps turn many sheets at once, so each one gets fewer strips.
    const strips = n > 3 ? 6 : 12
    leaves.forEach((j, k) => tl.add(flipLeaf(j, dir, duration, k === 0, strips), k * gap))

    if (double) {
      // The whole book slides so a closed cover sits in the middle, and the hard-cover boards
      // grow out of the spine as the first or last leaf lifts.
      const slide = duration * 0.85
      const leavingEdge = from === 0 || from === leafCount
      if (shiftFor(to) !== shiftFor(from)) {
        tl.to(
          stageRef.current,
          { xPercent: shiftFor(to), duration: slide, ease: 'power2.inOut' },
          leavingEdge ? 0 : end - slide,
        )
      }
      const board = (el, edge) => {
        if (from !== edge && to !== edge) return
        const hiding = to === edge
        tl.to(
          el,
          { scaleX: hiding ? 0 : 1, duration: duration * 0.55, ease: 'power2.inOut' },
          hiding ? end - duration * 0.6 : duration * 0.2,
        )
      }
      board(boardL.current, 0)
      board(boardR.current, leafCount)
    }
  }

  useGSAP(
    () => {
      setRest(posRef.current)
      onChangeRef.current?.({ pos: posRef.current, maxPos, visible: visibleOf(posRef.current) })

      // Swipe to turn on touch screens.
      const swipe = Observer.create({
        target: stageRef.current,
        type: 'touch',
        tolerance: 60,
        onLeft: () => turnTo(posRef.current + 1),
        onRight: () => turnTo(posRef.current - 1),
      })
      return () => {
        swipe.kill()
        timelineRef.current?.kill()
        ;[...rigs.current.keys()].forEach(dropRig)
        busyRef.current = false
      }
    },
    { scope: rootRef, dependencies: [mode] },
  )

  useImperativeHandle(ref, () => ({
    next: () => turnTo(posRef.current + 1),
    prev: () => turnTo(posRef.current - 1),
    toStart: () => turnTo(0),
    goToPage: (i) => turnTo(double ? Math.ceil(i / 2) : i),
  }))

  const visible = new Set(visibleOf(pos))
  const atStart = pos === 0
  const atEnd = pos === maxPos

  return (
    <div className={`book book--${mode}`} ref={rootRef}>
      <div className="stage" ref={stageRef}>
        <div className="board board--l" ref={boardL} aria-hidden="true" />
        <div className="board board--r" ref={boardR} aria-hidden="true" />

        <div className="leaves">
          {range(0, leafCount).map((j) => {
            const frontIndex = double ? 2 * j : j
            const backIndex = double ? 2 * j + 1 : null
            return (
              <div
                className="leaf"
                key={j}
                ref={(el) => {
                  leafEls.current[j] = el
                }}
              >
                <Face page={pages[frontIndex]} side="front" hidden={!visible.has(frontIndex)} />
                {backIndex !== null && (
                  <Face page={pages[backIndex]} side="back" hidden={!visible.has(backIndex)} />
                )}
              </div>
            )
          })}
          <div className="cast cast--l" ref={castL} aria-hidden="true" />
          <div className="cast cast--r" ref={castR} aria-hidden="true" />
        </div>

        {/* Clickable page edges, a mouse shortcut for the Previous and Next buttons. */}
        {!atStart && (
          <button
            type="button"
            className="edge edge--l"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => turnTo(posRef.current - 1)}
          />
        )}
        {!atEnd && (
          <button
            type="button"
            className={`edge edge--r${atStart ? ' edge--cover' : ''}`}
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => turnTo(posRef.current + 1)}
          />
        )}
      </div>
    </div>
  )
}
