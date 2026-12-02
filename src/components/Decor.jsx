// Shared decorative pieces for the Adarbiq "spread" identity.

// Outlined hexagon tile with an icon inside.
export function HexTile({ icon: Icon, size = 52, className = '', solid = false }) {
  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center ${solid ? 'text-white' : 'text-royal'} ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 52 52" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path
          d="M26 2.5l20.5 11.8v23.4L26 49.5 5.5 37.7V14.3z"
          strokeWidth="1.6"
          className={`transition-colors duration-200 ${solid ? 'fill-royal stroke-royal' : 'fill-white stroke-royal group-hover:fill-royal-50'}`}
        />
        <path d="M26 2.5l20.5 11.8-6 3.4L26 9.4z" className="fill-cyan" />
      </svg>
      <Icon className="relative h-[42%] w-[42%]" strokeWidth={1.9} />
    </span>
  )
}

// Converging / diverging lines: the "spread" between a buy price and a sell price.
export function SpreadLines({ className = '', tone = 'light' }) {
  const a = tone === 'light' ? '#93a8f0' : '#c3d0f8'
  const b = '#16b9d4'
  return (
    <svg viewBox="0 0 600 120" preserveAspectRatio="none" className={`block w-full ${className}`} aria-hidden="true">
      <path d="M0 10 C 180 10, 300 60, 600 60" fill="none" stroke={a} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      <path d="M0 110 C 180 110, 300 60, 600 60" fill="none" stroke={b} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      <path d="M0 10 L0 110" stroke={a} strokeWidth="1.2" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
      <rect x="590" y="50" width="10" height="10" fill={b} transform="rotate(45 595 55)" />
    </svg>
  )
}

// Diagonal cyan stripes used behind heroes.
export function DiagonalAccent({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <div className="absolute inset-0 -skew-x-[24deg] bg-royal/[0.06]" />
      <div className="absolute inset-y-0 left-[38%] w-[14%] -skew-x-[24deg] bg-cyan/20" />
      <div className="absolute inset-y-0 left-[58%] w-[3%] -skew-x-[24deg] bg-royal/60" />
      <div className="absolute inset-y-0 left-[68%] w-[1.5%] -skew-x-[24deg] bg-cyan" />
    </div>
  )
}
