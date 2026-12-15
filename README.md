# Avani Nawal · The Story of Avani

An interactive storybook portfolio. Vite, React 19 and GSAP.

```
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # production build in dist/
npm run lint
npm run format
```

## Where things live

| Path | What it does |
| --- | --- |
| `src/data/resume.js` | Every word in the book. Edit here, the pages update. |
| `src/components/pages/buildPages.jsx` | The spread list: which page sits where. |
| `src/components/pages/ContentPages.jsx` | One component per page type. Each takes a `scale` to fit its text. |
| `src/components/Book/Book.jsx` | The flip engine: leaves, turn timelines, swipe, imperative API. |
| `src/components/Book/Book.css` | Leaf 3D, page shading, hard-cover boards, covers. |
| `src/styles/pages.css` | Page typography, sized in container units (`cqw`/`cqh`). |
| `src/components/chrome/` | Top bar, contents sheet, reader bar. |

## How the book works

- A **leaf** is one sheet with a front and a back, hinged on the spine. `pos` is the number of
  leaves turned to the left. On desktop a spread shows `pages[2pos - 1]` and `pages[2pos]`.
- Pages are sized in container units, so a page is a fixed layout that scales with the book and
  never scrolls. Below 820px the book switches to one page at a time.
- GSAP: `gsap.timeline` for turns, `gsap.utils.clamp`, `SplitText` on the cover name,
  `Observer` for swipe, `matchMedia` and `prefers-reduced-motion` for accessibility.

## To add a portrait

In `src/components/pages/OpenerPage.jsx`, replace the monogram in `Portrait` with
`<img src="/portrait.jpg" alt="Avani Nawal" />` and put the photo in `public/`.
