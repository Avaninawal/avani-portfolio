import { chapters } from '../../data/resume.js'
import Art from '../ui/Art.jsx'

function Portrait() {
  return (
    <div className="portrait">
      <div className="portrait__photo">
        <img src="/portrait.png" alt="Avani Nawal" />
      </div>
      <p className="portrait__name">Avani Nawal</p>
    </div>
  )
}

export default function OpenerPage({ chapter }) {
  const c = chapters[chapter]
  return (
    <div className="page page--opener">
      <p className="opener__no">Chapter {c.numeral}</p>
      <h3 className="opener__title">{c.title}</h3>
      {c.art === 'portrait' ? <Portrait /> : <Art name={c.art} className="opener__art" />}
      <p className="script">{c.script}</p>
    </div>
  )
}
