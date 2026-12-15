// One side of a leaf. `hidden` marks pages that are not on show, so keyboard focus and
// screen readers skip them.
export default function Face({ page, side, hidden }) {
  const className = ['face', `face--${side}`, page.cover ? 'face--cover' : '']
    .filter(Boolean)
    .join(' ')
  return (
    <div className={className} inert={hidden}>
      {page.node}
      {page.folio != null && <span className="folio">{String(page.folio).padStart(2, '0')}</span>}
      <div className="shade" aria-hidden="true" />
    </div>
  )
}
