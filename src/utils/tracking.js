// Minimal click/lead tracker using localStorage; can be replaced with analytics later.
// Stores event names and non-personal metadata only. Nothing leaves the browser.
export function track(eventName, payload = {}) {
  try {
    const now = new Date().toISOString()
    const key = 'mmx-tracking'
    const prev = JSON.parse(localStorage.getItem(key) || '[]')
    prev.push({ event: eventName, at: now, ...payload })
    localStorage.setItem(key, JSON.stringify(prev.slice(-100)))
  } catch {
    // Storage unavailable (private mode, blocked): ignore.
  }
}

export function getEvents() {
  try {
    return JSON.parse(localStorage.getItem('mmx-tracking') || '[]')
  } catch {
    return []
  }
}
