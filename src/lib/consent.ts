/**
 * Notice + opt-out: Google Analytics and Microsoft Clarity run for every
 * visitor who has not turned "Analytics" off in Privacy settings. The opt-out
 * and the dismissed notice are each remembered in the browser for six months.
 */
export type AnalyticsChoice = 'granted' | 'denied'

const CHOICE_KEY = 'nt-privacy-consent'
const NOTICE_KEY = 'nt-privacy-notice'
const SIX_MONTHS_MS = 183 * 24 * 60 * 60 * 1000

/** Fired on window by the footer's "Privacy settings" link to open the settings panel. */
export const OPEN_SETTINGS_EVENT = 'nt:privacy-settings'

/** Never track these: the CMS studio and any admin, leads, dashboard or API route. */
export const EXCLUDED_PATHS = /^\/(studio|admin|leads|dashboard|api)(\/|$)/

function readFresh(key: string): Record<string, unknown> | null {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return null
    const saved = JSON.parse(raw) as Record<string, unknown>
    if (typeof saved.at !== 'number' || Date.now() - saved.at > SIX_MONTHS_MS) {
      window.localStorage.removeItem(key)
      return null
    }
    return saved
  } catch {
    return null
  }
}

function write(key: string, value: Record<string, unknown>) {
  try {
    window.localStorage.setItem(key, JSON.stringify({ ...value, at: Date.now() }))
  } catch {
    // Storage blocked (private mode, settings): the choice still applies to this page.
  }
}

/** True when the visitor has turned analytics off (and the opt-out is under six months old). */
export const optedOut = () => readFresh(CHOICE_KEY)?.analytics === 'denied'

/** Whether analytics may run on this page: not opted out, not an excluded route. */
export const trackingAllowed = () => !optedOut() && !EXCLUDED_PATHS.test(window.location.pathname)

export const saveChoice = (analytics: AnalyticsChoice) => write(CHOICE_KEY, { analytics })

export const noticeDismissed = () => readFresh(NOTICE_KEY) !== null
export const dismissNotice = () => write(NOTICE_KEY, { dismissed: true })
