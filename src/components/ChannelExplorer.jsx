import { useState } from 'react'
import { Info } from 'lucide-react'
import { CHANNELS, DEMO_LABEL, FUNNELS, fmt, runFunnel } from '../data/mockData'
import { Donut } from './Charts'

export default function ChannelExplorer() {
  const [selected, setSelected] = useState('arbitrage')
  const [budget, setBudget] = useState(20000)
  const [hidden, setHidden] = useState([])

  const channel = CHANNELS.find((c) => c.id === selected)
  const funnel = FUNNELS[selected]
  const result = runFunnel(selected, budget)
  const max = result.volumes[0] || 1
  const positive = result.net >= 0

  const visible = CHANNELS.filter((c) => !hidden.includes(c.id))
  const mixTotal = visible.reduce((a, c) => a + c.share, 0) || 1
  const toggle = (id) => setHidden((h) => (h.includes(id) ? h.filter((x) => x !== id) : h.length < CHANNELS.length - 1 ? [...h, id] : h))

  const min = 5000
  const maxB = 100000
  const pct = ((budget - min) / (maxB - min)) * 100

  return (
    <div className="relative pb-3 pr-3 sm:pb-4 sm:pr-4">
      <div className="absolute inset-0 left-3 top-3 rounded-md border border-royal-200 bg-royal-50 sm:left-4 sm:top-4" aria-hidden="true" />
      <div className="card card-flat relative overflow-hidden border-royal-300 shadow-frame">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge bg-royal-50 px-5 py-3">
          <span className="flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="h-2 w-2 rotate-45 bg-cyan" aria-hidden="true" />
            Channel mix and funnel explorer
          </span>
          <span className="num inline-flex items-center gap-2 rounded-sm border border-cyan bg-cyan-50 px-3 py-1 text-[11px] font-medium text-royal-800">
            {DEMO_LABEL}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          {/* Left: channel mix */}
          <div className="border-b border-edge p-5 sm:p-6 lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-5">
              <Donut
                size={132}
                thickness={18}
                data={visible.map((c) => ({ id: c.id, label: c.name, color: c.color, value: c.share }))}
                activeId={selected}
                centerTop={`${visible.length}/${CHANNELS.length}`}
                centerBottom="channels in mix"
              />
              <p className="text-xs leading-relaxed text-ink-600">
                Illustrative budget split. Switch channels off to see how the mix changes, or select one to open its funnel.
              </p>
            </div>

            <ul className="mt-5 space-y-2" aria-label="Channels">
              {CHANNELS.map((c) => {
                const off = hidden.includes(c.id)
                const share = off ? 0 : (c.share / mixTotal) * 100
                return (
                  <li key={c.id} className="flex items-stretch gap-2">
                    <button
                      type="button"
                      onClick={() => setSelected(c.id)}
                      aria-pressed={selected === c.id}
                      className={`flex min-w-0 flex-1 items-center gap-3 rounded-md border px-3 py-2.5 text-left transition ${selected === c.id ? 'border-royal bg-royal-50 shadow-[3px_3px_0_#16b9d4]' : 'border-edge bg-white hover:border-royal-300'} ${off ? 'opacity-50' : ''}`}
                    >
                      <span className="h-2.5 w-2.5 shrink-0 rotate-45" style={{ background: c.color }} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-ink">{c.name}</span>
                        <span className="mt-1.5 block h-1 overflow-hidden bg-edge">
                          <span className="block h-full transition-all duration-500" style={{ width: `${share}%`, background: c.color }} />
                        </span>
                      </span>
                      <span className="num w-12 text-right text-xs text-ink-600">{share.toFixed(0)}%</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggle(c.id)}
                      aria-pressed={!off}
                      aria-label={`${off ? 'Include' : 'Exclude'} ${c.name} in the mix`}
                      className={`num w-14 shrink-0 rounded-md border text-[11px] font-semibold uppercase transition ${off ? 'border-edge bg-white text-ink-600' : 'border-royal bg-royal text-white hover:bg-royal-600'}`}
                    >
                      {off ? 'off' : 'on'}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Right: funnel */}
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-ink">{channel.name}</h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-600">{funnel.blurb}</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between">
                <label htmlFor="budget" className="label !mb-0">Monthly media budget</label>
                <output htmlFor="budget" className="num text-lg font-semibold text-ink">{fmt.money(budget)}</output>
              </div>
              <input
                id="budget"
                type="range"
                min={min}
                max={maxB}
                step={1000}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="slider mt-3 w-full"
                style={{ '--pct': `${pct}%` }}
                aria-valuetext={fmt.money(budget)}
              />
              <div className="num mt-1 flex justify-between text-[11px] text-ink-600">
                <span>{fmt.money(min)}</span>
                <span>{fmt.money(maxB)}</span>
              </div>
            </div>

            <ol className="mt-6 space-y-3" aria-label={`${channel.name} funnel`}>
              {funnel.stages.map((s, i) => {
                const v = result.volumes[i]
                const w = Math.max(6, (v / max) * 100)
                return (
                  <li key={s.label}>
                    <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
                      <span className="text-ink">{s.label}</span>
                      <span className="num text-right text-ink-600">
                        {fmt.compact(v)}
                        {i > 0 && <span className="ml-2 text-[11px]">{((v / result.volumes[i - 1]) * 100).toFixed(1)}% of prev</span>}
                      </span>
                    </div>
                    <div className="h-7 rounded-sm bg-mist">
                      <div
                        className="h-full rounded-sm transition-all duration-500"
                        style={{ width: `${w}%`, background: channel.color, clipPath: 'polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)' }}
                      />
                    </div>
                  </li>
                )
              })}
            </ol>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-md border border-edge bg-mist/70 p-3.5">
                <div className="num text-[10px] uppercase tracking-wider text-ink-600">Modelled revenue</div>
                <div className="num mt-1 text-lg font-semibold text-ink">{fmt.money(result.revenue)}</div>
              </div>
              <div className="rounded-md border border-edge bg-mist/70 p-3.5">
                <div className="num text-[10px] uppercase tracking-wider text-ink-600">Media spend</div>
                <div className="num mt-1 text-lg font-semibold text-ink">{fmt.money(budget)}</div>
              </div>
              <div className={`rounded-md border p-3.5 ${positive ? 'border-cyan bg-cyan-50' : 'border-ink-400 bg-white'}`}>
                <div className="num text-[10px] uppercase tracking-wider text-ink-600">Modelled net spread</div>
                <div className={`num mt-1 text-lg font-semibold ${positive ? 'text-royal' : 'text-ink-700'}`}>{fmt.money(result.net)}</div>
              </div>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-600">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal" />
              <span>
                {funnel.costLabel}: <span className="num text-ink">{channel.id === 'social' ? `$${(funnel.unitCost * 1000).toFixed(2)}` : `$${funnel.unitCost.toFixed(2)}`}</span>. Stage rates are assumptions chosen to explain how the funnel works. They are not benchmarks, forecasts or client results.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
