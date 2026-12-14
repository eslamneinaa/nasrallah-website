/**
 * The visitor's choice about optional analytics (Microsoft Clarity), kept in
 * the browser for six months. Nothing optional loads until the choice is
 * "granted"; with no stored choice the banner asks.
 */
export type AnalyticsChoice = 'granted' | 'denied'

const KEY = 'nt-privacy-consent'
const SIX_MONTHS_MS = 183 * 24 * 60 * 60 * 1000

/** Fired on window whenever the choice changes. */
export const CONSENT_EVENT = 'nt:consent-change'
/** Fired on window by the footer's "Privacy settings" link to reopen the banner. */
export const OPEN_SETTINGS_EVENT = 'nt:privacy-settings'

/** The stored choice, or null if there is none or it is older than six months. */
export function readChoice(): AnalyticsChoice | null {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return null
    const saved = JSON.parse(raw) as { analytics?: string; at?: number }
    if (!saved.at || Date.now() - saved.at > SIX_MONTHS_MS) {
      window.localStorage.removeItem(KEY)
      return null
    }
    return saved.analytics === 'granted' || saved.analytics === 'denied' ? saved.analytics : null
  } catch {
    return null
  }
}

export function saveChoice(analytics: AnalyticsChoice) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ analytics, at: Date.now() }))
  } catch {
    // Storage blocked (private mode, settings): the choice still applies to this page.
  }
  window.dispatchEvent(new CustomEvent<AnalyticsChoice>(CONSENT_EVENT, { detail: analytics }))
}
