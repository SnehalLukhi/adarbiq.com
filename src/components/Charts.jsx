import { useEffect, useId, useRef, useState } from 'react'

// Hand-built SVG charts. No chart library.

function useWidth(initial = 600) {
  const ref = useRef(null)
  const [w, setW] = useState(initial)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const measure = () => {
      const next = Math.floor(el.getBoundingClientRect().width)
      if (next > 0) setW(next)
    }
    measure()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure)
      return () => window.removeEventListener('resize', measure)
    }
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, w]
}

function niceMax(v) {
  const pow = Math.pow(10, Math.floor(Math.log10(v)))
  const n = v / pow
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10
  return step * pow
}

export function Sparkline({ values, color = '#2446d8', height = 28, fill = true, className = '' }) {
  const uid = useId().replace(/:/g, '')
  const w = 100
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const pts = values.map((v, i) => [(i / (values.length - 1)) * w, height - 3 - ((v - min) / span) * (height - 6)])
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join('')
  return (
    <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className={`block w-full ${className}`} style={{ height }} aria-hidden="true">
      {fill && (
        <>
          <defs>
            <linearGradient id={`sp${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity="0.35" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${d}L${w} ${height}L0 ${height}Z`} fill={`url(#sp${uid})`} />
        </>
      )}
      <path d={d} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function AreaChart({ labels, series, height = 230, format = (v) => v, ariaLabel = 'Area chart' }) {
  const uid = useId().replace(/:/g, '')
  const [ref, width] = useWidth()
  const [hover, setHover] = useState(null)
  const pad = { t: 12, r: 12, b: 26, l: 46 }
  const iw = Math.max(40, width - pad.l - pad.r)
  const ih = height - pad.t - pad.b
  const all = series.flatMap((s) => s.values)
  const max = niceMax(Math.max(...all) * 1.05)
  const x = (i) => pad.l + (i / (labels.length - 1)) * iw
  const y = (v) => pad.t + ih - (v / max) * ih
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max)
  const every = Math.max(1, Math.ceil(labels.length / (width < 420 ? 4 : 7)))

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * width
    const i = Math.round(((px - pad.l) / iw) * (labels.length - 1))
    setHover(Math.min(labels.length - 1, Math.max(0, i)))
  }

  const tipW = 132
  const tipH = 20 + series.length * 16
  const tipX = hover === null ? 0 : Math.min(width - tipW - 4, Math.max(pad.l, x(hover) + 10 > width - tipW ? x(hover) - tipW - 10 : x(hover) + 10))

  return (
    <div ref={ref} className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        role="img"
        aria-label={ariaLabel}
        className="block max-w-full touch-pan-y select-none"
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          {series.map((s, si) => (
            <linearGradient key={s.key} id={`ar${uid}${si}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={s.color} stopOpacity={si === 0 ? 0.32 : 0.1} />
              <stop offset="1" stopColor={s.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={width - pad.r} y1={y(t)} y2={y(t)} stroke="#d6e0fa" strokeDasharray={t === 0 ? '0' : '3 4'} />
            <text x={pad.l - 8} y={y(t) + 3.5} textAnchor="end" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#4a5675">
              {format(t)}
            </text>
          </g>
        ))}
        {labels.map((l, i) =>
          i % every === 0 || i === labels.length - 1 ? (
            <text key={l + i} x={x(i)} y={height - 8} textAnchor={i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'} fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#4a5675">
              {l}
            </text>
          ) : null,
        )}
        {series.map((s, si) => {
          const line = s.values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('')
          return (
            <g key={s.key}>
              <path d={`${line}L${x(s.values.length - 1)} ${y(0)}L${x(0)} ${y(0)}Z`} fill={`url(#ar${uid}${si})`} />
              <path d={line} fill="none" stroke={s.color} strokeWidth={si === 0 ? 2.2 : 1.6} strokeDasharray={si === 0 ? '0' : '5 4'} strokeLinejoin="round" strokeLinecap="round" />
            </g>
          )
        })}
        {hover !== null && (
          <g pointerEvents="none">
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + ih} stroke="#17213a" strokeOpacity="0.35" />
            {series.map((s) => (
              <circle key={s.key} cx={x(hover)} cy={y(s.values[hover])} r="4" fill="#ffffff" stroke={s.color} strokeWidth="2" />
            ))}
            <g transform={`translate(${tipX} ${pad.t + 4})`}>
              <rect width={tipW} height={tipH} rx="4" fill="#eef3ff" stroke="#d6e0fa" />
              <text x="10" y="15" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#4a5675">
                {labels[hover]}
              </text>
              {series.map((s, si) => (
                <g key={s.key} transform={`translate(10 ${30 + si * 16})`}>
                  <circle cx="3" cy="-3" r="3" fill={s.color} />
                  <text x="12" y="0" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill="#17213a">
                    {s.label}: {format(s.values[hover], true)}
                  </text>
                </g>
              ))}
            </g>
          </g>
        )}
      </svg>
    </div>
  )
}

export function BarChart({ data, height = 190, format = (v) => v, ariaLabel = 'Bar chart' }) {
  const [ref, width] = useWidth(320)
  const [active, setActive] = useState(null)
  const pad = { t: 22, r: 8, b: 26, l: 8 }
  const iw = width - pad.l - pad.r
  const ih = height - pad.t - pad.b
  const max = Math.max(...data.map((d) => d.value)) * 1.08
  const slot = iw / data.length
  const bw = Math.min(46, slot * 0.58)
  return (
    <div ref={ref} className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={ariaLabel} className="block max-w-full">
        {[0.25, 0.5, 0.75, 1].map((t) => (
          <line key={t} x1={pad.l} x2={width - pad.r} y1={pad.t + ih - t * ih} y2={pad.t + ih - t * ih} stroke="#d6e0fa" strokeDasharray="3 4" />
        ))}
        <line x1={pad.l} x2={width - pad.r} y1={pad.t + ih} y2={pad.t + ih} stroke="#d6e0fa" />
        {data.map((d, i) => {
          const h = (d.value / max) * ih
          const cx = pad.l + slot * i + slot / 2
          const on = active === i
          return (
            <g key={d.label} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} tabIndex={0} style={{ outline: 'none' }}>
              <rect x={cx - slot / 2} y={pad.t} width={slot} height={ih + 20} fill="transparent" />
              <rect x={cx - bw / 2} y={pad.t + ih - h} width={bw} height={h} rx="2" fill={d.color} opacity={active === null || on ? 1 : 0.4} />
              <text x={cx} y={pad.t + ih - h - 6} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#17213a">
                {format(d.value)}
              </text>
              <text x={cx} y={height - 8} textAnchor="middle" fontSize="10" fontFamily="Figtree, sans-serif" fill="#4a5675">
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function Donut({ data, size = 150, thickness = 20, centerTop, centerBottom, activeId, onActive }) {
  const r = 50 - thickness / 2
  const c = 2 * Math.PI * r
  const total = data.reduce((a, d) => a + d.value, 0)
  let acc = 0
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label="Donut chart of revenue share by channel" className="block max-w-full">
      <circle cx="50" cy="50" r={r} fill="none" stroke="#d6e0fa" strokeOpacity="0.5" strokeWidth={thickness} />
      <g transform="rotate(-90 50 50)">
        {data.map((d) => {
          const len = (d.value / total) * c
          const gap = 1.2
          const el = (
            <circle
              key={d.id}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth={activeId === d.id ? thickness + 3 : thickness}
              strokeDasharray={`${Math.max(0, len - gap)} ${c - Math.max(0, len - gap)}`}
              strokeDashoffset={-acc}
              opacity={activeId && activeId !== d.id ? 0.35 : 1}
              style={{ transition: 'stroke-width .2s, opacity .2s', cursor: 'pointer' }}
              onPointerEnter={() => onActive && onActive(d.id)}
              onPointerLeave={() => onActive && onActive(null)}
            />
          )
          acc += len
          return el
        })}
      </g>
      {centerTop && (
        <text x="50" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#17213a">
          {centerTop}
        </text>
      )}
      {centerBottom && (
        <text x="50" y="60" textAnchor="middle" fontSize="5.5" fontFamily="Figtree, sans-serif" fill="#4a5675">
          {centerBottom}
        </text>
      )}
    </svg>
  )
}
