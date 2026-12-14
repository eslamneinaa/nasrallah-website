'use client'

import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'
import { siteConfig } from '@/config/site'
import { href } from '@/i18n/config'
import { gtag } from '@/lib/analytics'
import { dismissNotice, noticeDismissed, OPEN_SETTINGS_EVENT, optedOut, saveChoice, trackingAllowed } from '@/lib/consent'
import type { Locale } from '@/lib/types'

const CLARITY_ID = 'zszg28bf72'

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] }
declare global {
  interface Window {
    clarity?: ClarityFn
  }
}

/** Microsoft's loader snippet (learn.microsoft.com/clarity); ad storage always denied. */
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
  w.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' })
}

/** Deletes Clarity's and Google Analytics' first-party cookies on every domain form they may use. */
function clearAnalyticsCookies() {
  const host = location.hostname
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((n) => n === '_clck' || n === '_clsk' || n === '_ga' || n.startsWith('_ga_'))
  for (const name of new Set([...names, '_clck', '_clsk', '_ga'])) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`
    }
  }
}

/** Turns analytics off now: revoke in both tools' consent APIs, stop GA, clear cookies, reload clean. */
function optOut() {
  saveChoice('denied')
  if (window.clarity) {
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' })
    window.clarity('consent', false)
  }
  if (siteConfig.googleAnalyticsId) {
    gtag('consent', 'update', { analytics_storage: 'denied' })
    ;(window as unknown as Record<string, boolean>)[`ga-disable-${siteConfig.googleAnalyticsId}`] = true
  }
  clearAnalyticsCookies()
  location.reload()
}

type Labels = { region: string; text: string; policy: string; ok: string; settings: string; toggle: string; toggleHint: string; save: string; close: string }

/**
 * A small notice that analytics run (one "OK" button, which only hides it),
 * the Clarity loader, and the Privacy settings panel with the analytics switch.
 * Google Analytics itself is loaded by <Analytics />, which checks the same opt-out.
 */
export function PrivacyConsent({ locale, labels }: { locale: Locale; labels: Labels }) {
  const [notice, setNotice] = useState(false)
  const [panel, setPanel] = useState(false)
  const [enabled, setEnabled] = useState(true)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const noticeRef = useRef<HTMLElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (trackingAllowed()) loadClarity()
    if (!noticeDismissed()) setNotice(true)
    const onOpen = () => {
      setEnabled(!optedOut())
      setNotice(false)
      setPanel(true)
      requestAnimationFrame(() => toggleRef.current?.focus())
    }
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, onOpen)
  }, [])

  // While the notice shows, give the page that much extra room at the end, so the footer
  // links can always be scrolled clear of it and nothing stays covered.
  useEffect(() => {
    const el = noticeRef.current
    if (!notice || !el) return
    // Inside the footer, so the extra room keeps the footer's own background.
    const target = document.querySelector<HTMLElement>('footer') ?? document.body
    const base = parseFloat(getComputedStyle(target).paddingBottom) || 0
    const fit = () => {
      target.style.paddingBottom = `${base + el.offsetHeight + 24}px`
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(el)
    return () => {
      observer.disconnect()
      target.style.paddingBottom = ''
    }
  }, [notice])

  const save = () => {
    setPanel(false)
    if (!enabled && !optedOut()) optOut()
    else if (enabled && optedOut()) {
      saveChoice('granted')
      location.reload()
    }
  }

  // Bottom start corner, clear of the WhatsApp button at the end corner; fixed, so nothing on the page moves.
  const box =
    'fixed start-3 end-[5.5rem] bottom-3 z-40 border border-gold-500/50 bg-maroon-950 p-4 text-pearl-100 shadow-lift sm:start-5 sm:end-auto sm:bottom-5 sm:w-[26rem]'
  const button =
    'border border-gold-400 px-5 py-2 text-sm font-medium text-pearl-50 transition hover:bg-gold-400/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300'
  const link = 'text-gold-300 underline underline-offset-4 hover:text-gold-200'

  if (panel) {
    return (
      <section
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        className={box}
        onKeyDown={(e) => e.key === 'Escape' && setPanel(false)}
      >
        <h2 id={titleId} className="text-sm font-semibold text-gold-300">
          {labels.settings}
        </h2>
        <div className="mt-3 flex items-center justify-between gap-4">
          <span className="text-sm">
            {labels.toggle}
            <span className="block text-xs text-pearl-200/70">{labels.toggleHint}</span>
          </span>
          <button
            ref={toggleRef}
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label={labels.toggle}
            onClick={() => setEnabled((v) => !v)}
            className={`relative h-6 w-11 shrink-0 rounded-full border border-gold-400 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 ${enabled ? 'bg-gold-400' : 'bg-transparent'}`}
          >
            <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-pearl-50 transition-all ${enabled ? 'start-[1.4rem]' : 'start-0.5'}`} />
          </button>
        </div>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={save} className={`${button} flex-1`}>
            {labels.save}
          </button>
          <button type="button" onClick={() => setPanel(false)} className={`${button} flex-1`}>
            {labels.close}
          </button>
        </div>
      </section>
    )
  }

  if (!notice) return null
  return (
    // Compact on phones (small text, the button beside it) so it covers as little of the page as possible.
    <section ref={noticeRef} role="region" aria-label={labels.region} className={`${box} flex items-end gap-3 !p-3 sm:!p-4`}>
      <p className="min-w-0 flex-1 text-xs leading-relaxed text-pearl-200/90 sm:text-sm">
        {labels.text}{' '}
        <Link href={href(locale, 'privacy-policy')} className={link}>
          {labels.policy}
        </Link>
      </p>
      <button
        type="button"
        onClick={() => {
          dismissNotice()
          setNotice(false)
        }}
        className={`${button} shrink-0 !px-4 !py-1.5`}
      >
        {labels.ok}
      </button>
    </section>
  )
}

/** The footer's "Privacy settings" link: opens the panel to turn analytics off or back on. */
export function PrivacySettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))} className={className}>
      {label}
    </button>
  )
}
