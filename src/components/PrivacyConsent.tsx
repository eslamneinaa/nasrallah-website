'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { href } from '@/i18n/config'
import { CONSENT_EVENT, OPEN_SETTINGS_EVENT, readChoice, saveChoice, type AnalyticsChoice } from '@/lib/consent'
import type { Locale } from '@/lib/types'

const CLARITY_ID = 'zszg28bf72'
/** Never record these: the CMS studio and any admin, leads, dashboard or API route. */
const EXCLUDED = /^\/(studio|admin|leads|dashboard|api)(\/|$)/

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] }
declare global {
  interface Window {
    clarity?: ClarityFn
  }
}

/** Microsoft's loader snippet (learn.microsoft.com/clarity), run only after the visitor accepts. */
function loadClarity() {
  if (document.getElementById('ms-clarity')) return
  const w = window
  w.clarity =
    w.clarity ||
    function (...args: unknown[]) {
      ;(w.clarity!.q = w.clarity!.q || []).push(args)
    }
  const script = document.createElement('script')
  script.id = 'ms-clarity'
  script.async = true
  script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`
  document.head.appendChild(script)
  // Analytics only: ad storage stays denied (Clarity Consent API V2).
  w.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' })
}

/** Clarity's own first-party cookies, cleared on every domain form they may have been set on. */
function clearClarityCookies() {
  const host = location.hostname
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]
  for (const name of ['_clck', '_clsk']) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`
    }
  }
}

type Labels = { text: string; policy: string; accept: string; decline: string; region: string }

/**
 * The analytics consent banner and the Clarity loader. Clarity is never
 * requested before "Accept"; "Decline" or a later withdrawal signals denied
 * consent, erases Clarity's cookies and reloads the page so its script is gone.
 */
export function PrivacyConsent({ locale, labels }: { locale: Locale; labels: Labels }) {
  const [open, setOpen] = useState(false)
  const firstButton = useRef<HTMLButtonElement>(null)
  const loadedHere = useRef(false)

  const apply = useCallback((choice: AnalyticsChoice | null) => {
    if (EXCLUDED.test(location.pathname)) return
    if (choice === 'granted') {
      loadClarity()
      loadedHere.current = true
      return
    }
    if (choice === 'denied') {
      if (window.clarity) {
        window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' })
        window.clarity('consent', false)
      }
      clearClarityCookies()
      // Clarity keeps running without cookies once loaded, so start a clean page without it.
      if (loadedHere.current) location.reload()
    }
  }, [])

  useEffect(() => {
    const choice = readChoice()
    if (choice === null) setOpen(true)
    else apply(choice)

    const onChange = (e: Event) => apply((e as CustomEvent<AnalyticsChoice>).detail)
    const onOpen = () => {
      setOpen(true)
      requestAnimationFrame(() => firstButton.current?.focus())
    }
    window.addEventListener(CONSENT_EVENT, onChange)
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpen)
    return () => {
      window.removeEventListener(CONSENT_EVENT, onChange)
      window.removeEventListener(OPEN_SETTINGS_EVENT, onOpen)
    }
  }, [apply])

  const choose = (choice: AnalyticsChoice) => {
    setOpen(false)
    saveChoice(choice)
  }

  if (!open) return null
  const button =
    'flex-1 border px-4 py-2.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300'
  return (
    <section
      role="region"
      aria-label={labels.region}
      // Clear of the WhatsApp button (end-5, 3.5rem wide) on phones; a fixed box never shifts the page.
      className="fixed start-3 end-[5.5rem] bottom-3 z-40 border border-gold-500/50 bg-maroon-950 p-4 text-pearl-100 shadow-lift sm:start-5 sm:end-auto sm:bottom-5 sm:w-[26rem] sm:p-5"
    >
      <p className="text-sm leading-relaxed text-pearl-200/90">
        {labels.text}{' '}
        <Link href={href(locale, 'privacy-policy')} className="text-gold-300 underline underline-offset-4 hover:text-gold-200">
          {labels.policy}
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button ref={firstButton} type="button" onClick={() => choose('granted')} className={`${button} border-gold-400 text-pearl-50 hover:bg-gold-400/10`}>
          {labels.accept}
        </button>
        <button type="button" onClick={() => choose('denied')} className={`${button} border-gold-400 text-pearl-50 hover:bg-gold-400/10`}>
          {labels.decline}
        </button>
      </div>
    </section>
  )
}

/** The footer's "Privacy settings" link: reopens the banner to give or withdraw consent. */
export function PrivacySettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))} className={className}>
      {label}
    </button>
  )
}
