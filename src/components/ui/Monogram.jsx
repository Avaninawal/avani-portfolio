export default function Monogram({ className = '', ticks = false }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle
        cx="60"
        cy="60"
        r="49"
        fill="none"
        stroke="currentColor"
        strokeWidth=".6"
        strokeDasharray="1 3"
      />
      <text
        x="60"
        y="73"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="40"
        fontWeight="600"
        fill="currentColor"
        letterSpacing="2"
      >
        AN
      </text>
      {ticks && (
        <path d="M60 2v10M60 108v10M2 60h10M108 60h10" stroke="currentColor" strokeWidth="1.2" />
      )}
    </svg>
  )
}
