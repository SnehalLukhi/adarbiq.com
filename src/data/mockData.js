// Illustrative demo data for the dashboard visuals on this site.
// None of these figures are client results. Series are generated with a fixed
// seed so the numbers are stable between renders.

export const DEMO_LABEL = 'Demo data — illustrative only'

function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const CHANNELS = [
  { id: 'arbitrage', name: 'Search arbitrage', short: 'Arbitrage', color: '#2446d8', share: 0.38, margin: 0.31 },
  { id: 'social', name: 'Paid social', short: 'Social', color: '#16b9d4', share: 0.24, margin: 0.22 },
  { id: 'leadgen', name: 'Search lead gen', short: 'Lead gen', color: '#7a93ea', share: 0.16, margin: 0.27 },
  { id: 'affiliate', name: 'Affiliate', short: 'Affiliate', color: '#0c1a52', share: 0.12, margin: 0.35 },
  { id: 'monetise', name: 'App and web monetisation', short: 'Monetise', color: '#9aa6c4', share: 0.1, margin: 0.4 },
]

export const PERIODS = {
  '7D': { key: '7D', label: 'Last 7 days', points: 7, bucket: 'day', baseRevenue: 14800, seed: 7, deltas: [4.8, 7.9, 3.1, 1.6] },
  '30D': { key: '30D', label: 'Last 30 days', points: 30, bucket: 'day', baseRevenue: 14200, seed: 30, deltas: [9.4, 12.2, 6.8, 2.3] },
  '90D': { key: '90D', label: 'Last 90 days', points: 13, bucket: 'week', baseRevenue: 96500, seed: 90, deltas: [17.6, 21.3, 11.2, 5.1] },
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function labelsFor(period) {
  // Labels are relative so the demo never claims a real calendar window.
  const { points, bucket } = period
  return Array.from({ length: points }, (_, i) => {
    const back = points - 1 - i
    if (back === 0) return bucket === 'day' ? 'Today' : 'This wk'
    return bucket === 'day' ? `-${back}d` : `-${back}w`
  })
}

function buildSeries(period) {
  const rand = mulberry32(period.seed * 9973)
  const revenue = []
  const spend = []
  const sessions = []
  for (let i = 0; i < period.points; i++) {
    const trend = 1 + (i / period.points) * 0.14
    const season = period.bucket === 'day' ? 1 + 0.08 * Math.sin((i / 7) * Math.PI * 2 + 1) : 1 + 0.05 * Math.sin(i * 0.9)
    const noise = 0.94 + rand() * 0.12
    const rev = period.baseRevenue * trend * season * noise
    const margin = 0.22 + rand() * 0.12
    const sp = rev / (1 + margin)
    const rps = 0.052 + rand() * 0.012
    revenue.push(Math.round(rev))
    spend.push(Math.round(sp))
    sessions.push(Math.round(rev / rps))
  }
  return { revenue, spend, sessions }
}

const sum = (arr) => arr.reduce((a, b) => a + b, 0)

export function getDashboard(key) {
  const period = PERIODS[key]
  const { revenue, spend, sessions } = buildSeries(period)
  const net = revenue.map((r, i) => r - spend[i])
  const rps = revenue.map((r, i) => r / sessions[i])
  const totalRev = sum(revenue)
  const totalSpend = sum(spend)
  const totalNet = totalRev - totalSpend
  const totalSessions = sum(sessions)

  const kpis = [
    { id: 'revenue', label: 'Revenue', value: totalRev, kind: 'money', delta: period.deltas[0], spark: revenue, color: '#2446d8' },
    { id: 'net', label: 'Net spread', value: totalNet, kind: 'money', delta: period.deltas[1], spark: net, color: '#16b9d4', sub: `${((totalNet / totalRev) * 100).toFixed(1)}% margin` },
    { id: 'sessions', label: 'Sessions', value: totalSessions, kind: 'compact', delta: period.deltas[2], spark: sessions, color: '#7a93ea' },
    { id: 'rps', label: 'Revenue / session', value: totalRev / totalSessions, kind: 'money2', delta: period.deltas[3], spark: rps, color: '#0c1a52' },
  ]

  const rand = mulberry32(period.seed * 31 + 5)
  const channels = CHANNELS.map((c) => {
    const jitter = 0.94 + rand() * 0.12
    const rev = totalRev * c.share * jitter
    const m = Math.max(0.1, c.margin + (rand() - 0.5) * 0.04)
    const sp = rev / (1 + m)
    const sparkRand = mulberry32(period.seed * 131 + c.id.length * 17)
    const spark = Array.from({ length: Math.min(period.points, 14) }, (_, i) => {
      return c.share * 100 * (1 + i * 0.012) * (0.9 + sparkRand() * 0.2)
    })
    return { ...c, revenue: rev, spend: sp, net: rev - sp, marginPct: ((rev - sp) / rev) * 100, spark }
  })

  const sharedRev = sum(channels.map((c) => c.revenue))
  const mix = channels.map((c) => ({ id: c.id, label: c.name, color: c.color, value: c.revenue, pct: (c.revenue / sharedRev) * 100 }))

  return { period, labels: labelsFor(period), revenue, spend, sessions, net, kpis, channels, mix, totalRev, totalNet }
}

// Funnel model for the channel explorer. Rates are illustrative assumptions
// used to explain the mechanics, not benchmarks or forecasts.
export const FUNNELS = {
  arbitrage: {
    blurb: 'Buy intent-matched clicks, route them to a monetised search page, and keep the gap between click cost and click revenue.',
    costLabel: 'Cost per paid click',
    stages: [
      { label: 'Paid clicks', per: 1 },
      { label: 'Landed sessions', per: 0.93 },
      { label: 'Searches started', per: 0.58 },
      { label: 'Monetised ad clicks', per: 0.21 },
    ],
    unitCost: 0.18,
    revPerFinal: 1.12,
  },
  social: {
    blurb: 'Creative-led prospecting on social feeds, measured on cost per qualified action rather than likes.',
    costLabel: 'Cost per 1,000 impressions',
    stages: [
      { label: 'Impressions', per: 1 },
      { label: 'Clicks', per: 0.014 },
      { label: 'Landed sessions', per: 0.011 },
      { label: 'Qualified actions', per: 0.0014 },
    ],
    unitCost: 0.0069,
    revPerFinal: 5.8,
  },
  leadgen: {
    blurb: 'High-intent search traffic into a short form, with validation and routing so only usable leads are counted.',
    costLabel: 'Cost per click',
    stages: [
      { label: 'Ad clicks', per: 1 },
      { label: 'Landed sessions', per: 0.95 },
      { label: 'Form starts', per: 0.31 },
      { label: 'Validated leads', per: 0.11 },
    ],
    unitCost: 1.05,
    revPerFinal: 11.5,
  },
  affiliate: {
    blurb: 'Partner and creator traffic paid on outcome, with tracking links and payout rules agreed up front.',
    costLabel: 'Cost per partner click',
    stages: [
      { label: 'Partner clicks', per: 1 },
      { label: 'Landed sessions', per: 0.91 },
      { label: 'Add to basket', per: 0.12 },
      { label: 'Approved sales', per: 0.028 },
    ],
    unitCost: 0.28,
    revPerFinal: 11.5,
  },
  monetise: {
    blurb: 'Buy sessions at a known cost and monetise the page with ad formats, mediation and affiliate or subscription offers.',
    costLabel: 'Cost per session',
    stages: [
      { label: 'Sessions', per: 1 },
      { label: 'Ad-viewable sessions', per: 0.84 },
      { label: 'Engaged sessions', per: 0.41 },
      { label: 'Ad-click sessions', per: 0.09 },
    ],
    unitCost: 0.03,
    revPerFinal: 0.44,
  },
}

export function runFunnel(channelId, budget) {
  const f = FUNNELS[channelId]
  const first = budget / f.unitCost
  const volumes = f.stages.map((s) => first * s.per)
  const revenue = volumes[volumes.length - 1] * f.revPerFinal
  return { volumes, revenue, net: revenue - budget, first }
}

export const fmt = {
  money(n) {
    return '$' + Math.round(n).toLocaleString('en-US')
  },
  money2(n) {
    return '$' + n.toFixed(3)
  },
  compact(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M'
    if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K'
    return String(Math.round(n))
  },
  moneyCompact(n) {
    if (Math.abs(n) >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M'
    if (Math.abs(n) >= 1e3) return '$' + (n / 1e3).toFixed(1) + 'K'
    return '$' + Math.round(n)
  },
  pct(n, d = 1) {
    return n.toFixed(d) + '%'
  },
  int(n) {
    return Math.round(n).toLocaleString('en-US')
  },
}

export function formatKpi(kpi) {
  if (kpi.kind === 'money') return fmt.moneyCompact(kpi.value)
  if (kpi.kind === 'money2') return fmt.money2(kpi.value)
  return fmt.compact(kpi.value)
}

export { MONTHS }
