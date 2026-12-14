import { ArrowUpRight, Star } from 'lucide-react'
import Link from 'next/link'
import { siteConfig, telHref, whatsappLink } from '@/config/site'
import { inBothLanguages } from '@/i18n'
import { href, pick } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries/en'
import { brandPages } from '@/lib/brands'
import { categoryHref, collections } from '@/lib/category-content'
import type { Category, Locale } from '@/lib/types'
import { Logo } from './Logo'
import { PrivacySettingsButton } from './PrivacyConsent'
import { OrnamentRule } from './ornaments'

type Props = { locale: Locale; dict: Dictionary; categories: Category[] }

export function Footer({ locale, dict, categories }: Props) {
  const year = new Date().getFullYear()
  const c = dict.contact
  const whatsapp = whatsappLink(inBothLanguages(locale, (d) => d.common.whatsappText))
  const explore = [
    { href: href(locale), label: dict.nav.home },
    { href: href(locale, 'about'), label: dict.nav.about },
    { href: href(locale, 'products'), label: dict.nav.products },
    { href: href(locale, 'safe-buying-guide'), label: dict.nav.guide },
    { href: href(locale, 'articles'), label: dict.nav.articles },
    { href: href(locale, 'videos'), label: dict.nav.videos },
    { href: href(locale, 'business-supply'), label: dict.nav.supply },
    { href: href(locale, 'request-quote'), label: dict.nav.quote },
    { href: href(locale, 'contact'), label: dict.nav.contact },
  ]
  const heading = 'eyebrow text-gold-400'
  const link = 'text-pearl-200/75 transition hover:text-gold-300'

  return (
    <footer className="relative overflow-hidden bg-maroon-950 text-pearl-100">
      <div className="bg-khatam pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden="true" />

      <div className="container-page relative">
        <div className="flex flex-col items-center border-b border-gold-500/20 py-16 text-center">
          <Logo locale={locale} tone="light" />
          <p className="display mt-8 text-2xl text-gold-300 ltr:italic">{dict.footer.slogan}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-pearl-200/70">{dict.footer.tagline}</p>
          <OrnamentRule className="mt-8" width="w-20" />
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-2">
            <h2 className={heading}>{dict.footer.explore}</h2>
            <ul className="mt-6 space-y-3">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className={heading}>{dict.footer.categories}</h2>
            <ul className="mt-6 space-y-3">
              {Object.entries(collections).map(([slug, collection]) => (
                <li key={slug}>
                  <Link href={categoryHref(locale, slug)} className={link}>
                    {collection.label[locale]}
                  </Link>
                </li>
              ))}
              {categories.map((category) => (
                <li key={category._id}>
                  <Link href={categoryHref(locale, category.slug)} className={link}>
                    {pick(category.title, locale)}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className={`${heading} mt-10`}>{dict.brandPage.footer}</h2>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
              {brandPages.map((brand) => (
                <li key={brand.slug}>
                  <Link href={href(locale, `brands/${brand.slug}`)} className={link} dir="ltr">
                    {brand.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className={heading}>{dict.footer.contact}</h2>
            <dl className="mt-6 space-y-4 text-pearl-200/75">
              <div>
                <dt className="text-xs text-gold-500/90">{c.phone}</dt>
                <dd className="mt-1 flex flex-wrap gap-x-3">
                  {siteConfig.phones.map((p) => (
                    <a key={p.tel} href={telHref(p.tel)} dir="ltr" className={link}>
                      {p.display}
                    </a>
                  ))}
                </dd>
              </div>
              {whatsapp && (
                <div>
                  <dt className="text-xs text-gold-500/90">{c.whatsapp}</dt>
                  <dd className="mt-1">
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={link}>
                      <span dir="ltr">{siteConfig.whatsappDisplay}</span>
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs text-gold-500/90">{c.fax}</dt>
                <dd className="mt-1">
                  <span dir="ltr">{siteConfig.fax.display}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-gold-500/90">{c.email}</dt>
                <dd className="mt-1">
                  <a href={`mailto:${siteConfig.email}`} className={link}>
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-gold-500/90">{c.instagram}</dt>
                <dd className="mt-1">
                  <a href={siteConfig.instagram.url} target="_blank" rel="noopener noreferrer me" className={link}>
                    <span dir="ltr">{siteConfig.instagram.handle}</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-4">
            <h2 className={heading}>{dict.footer.visit}</h2>
            <address className="mt-6 leading-relaxed text-pearl-200/75 not-italic">{siteConfig.address[locale]}</address>
            <div className="mt-5 border-s border-gold-500/40 ps-4 text-sm text-pearl-200/75">
              <p className="text-pearl-100">{siteConfig.hours.days[locale]}</p>
              {siteConfig.hours.shifts.map((s) => (
                <p key={s.label.en} className="mt-1">
                  {s.label[locale]}: <span className="whitespace-nowrap tabular-nums">{s.time[locale]}</span>
                </p>
              ))}
              <p className="mt-1 text-pearl-200/50">{siteConfig.hours.closed[locale]}</p>
            </div>
            <a
              href={siteConfig.map.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-gold-300 transition hover:text-gold-200"
            >
              {c.directions}
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.googleReview}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-fit items-center gap-2 text-sm text-gold-300 transition hover:text-gold-200"
            >
              <Star className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              {c.review}
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-gold-500/20">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-sm text-pearl-200/55 sm:flex-row">
          <p>
            © {year} {siteConfig.name[locale]}. {dict.footer.rights}
          </p>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href={href(locale, 'privacy-policy')} className="transition hover:text-gold-300">
              {dict.footer.privacy}
            </Link>
            <PrivacySettingsButton label={dict.consent.settings} className="transition hover:text-gold-300" />
          </span>
        </div>
      </div>
    </footer>
  )
}
