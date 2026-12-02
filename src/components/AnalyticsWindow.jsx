import { useMemo, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, BarChart3, Gauge, Layers, LineChart, Settings2, Table2 } from 'lucide-react'
import { AreaChart, BarChart, Donut, Sparkline } from './Charts'
import { DEMO_LABEL, PERIODS, fmt, formatKpi, getDashboard } from '../data/mockData'

const NAV = [
  { icon: Gauge, label: 'Overview', active: true },
  { icon: LineChart, label: 'Trends' },
  { icon: Layers, label: 'Channels' },
  { icon: Table2, label: 'Reports' },
  { icon: Settings2, label: 'Settings' },
]

function KpiCard({ kpi }) {
  const up = kpi.delta >= 0
  return (
    <div className="min-w-0 rounded-md border border-edge bg-mist/70 p-3.5">
      <div className="flex items-start justify-between gap-2">
        <span className="num text-[10px] font-medium uppercase leading-tight tracking-wider text-ink-600">{kpi.label}</span>
        <span className={`num inline-flex shrink-0 items-center gap-0.5 text-[11px] font-medium ${up ? 'text-royal' : 'text-ink-600'}`}>
          {up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {Math.abs(kpi.delta).toFixed(1)}%
        </span>
      </div>
      <div className="num mt-2 text-xl font-semibold text-ink">{formatKpi(kpi)}</div>
      <div className="num mt-0.5 h-4 text-[11px] text-ink-600">{kpi.sub || 'vs previous period'}</div>
      <div className="mt-2">
        <Sparkline values={kpi.spark} color={kpi.color} height={30} />
      </div>
    </div>
  )
}

export default function AnalyticsWindow({ className = '' }) {
  const [period, setPeriod] = useState('30D')
  const [activeMix, setActiveMix] = useState(null)
  const data = useMemo(() => getDashboard(period), [period])

  const barData = data.channels.map((c) => ({ label: c.short, value: c.net, color: c.color }))
  const moneyAxis = (v, long) => (long ? fmt.money(v) : fmt.moneyCompact(v))

  return (
    <div className={`relative pb-3 pr-3 sm:pb-4 sm:pr-4 ${className}`}>
      {/* offset layered panels + diagonal cyan accents */}
      <div className="absolute inset-0 left-3 top-3 rounded-md border border-royal-200 bg-royal-50 sm:left-4 sm:top-4" aria-hidden="true" />
      <div className="absolute inset-0 left-1.5 top-1.5 rounded-md border border-royal-300 bg-white sm:left-2 sm:top-2" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-2 -top-2 z-10 h-14 w-14 border-l-[5px] border-t-[5px] border-cyan" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-1 right-10 z-10 hidden h-1.5 w-28 -skew-x-[32deg] bg-royal sm:block" aria-hidden="true" />

      <div className="dash relative overflow-hidden rounded-md border-2 border-royal bg-white text-ink shadow-frame">
        {/* Browser chrome */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-edge bg-royal-50 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 bg-royal" />
              <span className="h-2.5 w-2.5 bg-cyan" />
              <span className="h-2.5 w-2.5 bg-royal-200" />
            </div>
            <span className="num hidden min-w-0 truncate rounded-sm border border-edge bg-white px-3 py-1 text-[11px] text-ink-600 sm:inline">adarbiq / performance / overview</span>
          </div>
          <span className="num inline-flex items-center gap-2 rounded-sm border border-cyan bg-cyan-50 px-3 py-1 text-[11px] font-medium text-royal-800">
            <span className="h-1.5 w-1.5 rotate-45 bg-cyan" />
            {DEMO_LABEL}
          </span>
        </div>

        <div className="flex">
          {/* Sidebar (wide windows only) */}
          <aside className="dash-side w-14 shrink-0 flex-col items-center gap-1 border-r border-edge bg-mist/60 py-4" aria-hidden="true">
            {NAV.map(({ icon: Icon, label, active }) => (
              <div key={label} title={label} className={`flex h-10 w-10 items-center justify-center rounded-md ${active ? 'bg-royal text-white' : 'text-ink-600'}`}>
                <Icon className="h-[18px] w-[18px]" />
              </div>
            ))}
          </aside>

          <div className="min-w-0 flex-1 p-4 sm:p-5">
            {/* Toolbar */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-ink sm:text-lg">Performance overview</h3>
                <p className="num text-[11px] text-ink-600">{data.period.label} · USD · all programmes</p>
              </div>
              <div role="tablist" aria-label="Reporting period" className="inline-flex rounded-md border border-edge bg-white p-1">
                {Object.keys(PERIODS).map((k) => (
                  <button
                    key={k}
                    role="tab"
                    type="button"
                    id={`tab-${k}`}
                    aria-selected={period === k}
                    aria-controls="analytics-panel"
                    onClick={() => setPeriod(k)}
                    className={`num rounded-[4px] px-3.5 py-1.5 text-xs font-semibold transition ${period === k ? 'bg-royal text-white' : 'text-ink-600 hover:bg-royal-50 hover:text-royal'}`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>

            <div id="analytics-panel" role="tabpanel" aria-labelledby={`tab-${period}`} key={period} className="animate-fade-up space-y-4">
              {/* KPI row */}
              <div className="dash-kpis">
                {data.kpis.map((k) => (
                  <KpiCard key={k.id} kpi={k} />
                ))}
              </div>

              {/* Area chart */}
              <div className="min-w-0 rounded-md border border-edge bg-white p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold">Revenue vs spend</span>
                  <div className="num flex items-center gap-4 text-[11px] text-ink-600">
                    <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 bg-royal" />Revenue</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-0 w-4 border-t-2 border-dashed border-cyan" />Spend</span>
                  </div>
                </div>
                <AreaChart
                  labels={data.labels}
                  series={[
                    { key: 'rev', label: 'Revenue', color: '#2446d8', values: data.revenue },
                    { key: 'spend', label: 'Spend', color: '#16b9d4', values: data.spend },
                  ]}
                  format={moneyAxis}
                  ariaLabel={`Revenue versus spend, ${data.period.label}. Demo data.`}
                />
              </div>

              {/* Mix + bars */}
              <div className="dash-duo">
                <div className="min-w-0 rounded-md border border-edge bg-white p-4">
                  <span className="text-sm font-semibold">Revenue mix</span>
                  <div className="mt-3 flex flex-col items-center gap-4">
                    <Donut data={data.mix} size={140} centerTop={fmt.moneyCompact(data.totalRev)} centerBottom="total revenue" activeId={activeMix} onActive={setActiveMix} />
                    <ul className="w-full min-w-0 space-y-1">
                      {data.mix.map((m) => (
                        <li
                          key={m.id}
                          onPointerEnter={() => setActiveMix(m.id)}
                          onPointerLeave={() => setActiveMix(null)}
                          className={`flex items-center justify-between gap-2 rounded-sm px-2 py-1 text-xs transition ${activeMix === m.id ? 'bg-royal-50' : ''}`}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <span className="h-2.5 w-2.5 shrink-0 rotate-45" style={{ background: m.color }} />
                            <span className="truncate text-ink-600">{m.label}</span>
                          </span>
                          <span className="num text-ink">{m.pct.toFixed(1)}%</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="min-w-0 rounded-md border border-edge bg-white p-4">
                  <div className="mb-1 flex items-center gap-2 text-sm font-semibold">
                    <BarChart3 className="h-4 w-4 text-royal" /> Net spread by channel
                  </div>
                  <BarChart data={barData} format={fmt.moneyCompact} ariaLabel={`Net spread by channel, ${data.period.label}. Demo data.`} />
                </div>
              </div>

              {/* Ledger */}
              <div className="min-w-0 rounded-md border border-edge bg-white p-4">
                <div className="mb-3 text-sm font-semibold">Channel ledger</div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] text-left text-xs">
                    <thead>
                      <tr className="num border-b border-edge text-[10.5px] uppercase tracking-wider text-ink-600">
                        <th className="pb-2 pr-3 font-medium">Channel</th>
                        <th className="pb-2 pr-3 text-right font-medium">Spend</th>
                        <th className="pb-2 pr-3 text-right font-medium">Revenue</th>
                        <th className="pb-2 pr-3 text-right font-medium">Net</th>
                        <th className="pb-2 pr-3 text-right font-medium">Margin</th>
                        <th className="w-24 pb-2 font-medium">Trend</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.channels.map((c) => (
                        <tr key={c.id} className="border-b border-edge/70 last:border-0">
                          <td className="py-2.5 pr-3">
                            <span className="flex items-center gap-2 font-medium">
                              <span className="h-2 w-2 rotate-45" style={{ background: c.color }} />
                              {c.name}
                            </span>
                          </td>
                          <td className="num py-2.5 pr-3 text-right text-ink-600">{fmt.moneyCompact(c.spend)}</td>
                          <td className="num py-2.5 pr-3 text-right">{fmt.moneyCompact(c.revenue)}</td>
                          <td className="num py-2.5 pr-3 text-right font-medium text-royal">{fmt.moneyCompact(c.net)}</td>
                          <td className="num py-2.5 pr-3 text-right">{c.marginPct.toFixed(1)}%</td>
                          <td className="py-2.5"><Sparkline values={c.spark} color={c.color} height={22} fill={false} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <p className="num mt-4 text-[11px] leading-relaxed text-ink-600">
              {DEMO_LABEL}. Figures are generated for illustration and do not represent any client or Adarbiq result.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
