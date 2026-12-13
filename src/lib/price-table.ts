import { officeSafes } from './business-supply'
import { productDetails } from './product-details'
import type { Locale, Product } from './types'

type Row = { label: Record<Locale, string>; min: number; max: number; count: number; note?: Record<Locale, string> }

const priceOf = (p: Product) => productDetails[p.slug]?.price
const heightOf = (p: Product) => productDetails[p.slug]?.outside?.[1]
const fire = (p: Product) => productDetails[p.slug]?.fireHours
const inCategory = (...slugs: string[]) => (p: Product) => slugs.includes(p.category?.slug ?? '')
const SAFES = inCategory('fire-resistant-safes', 'hotel-safes', 'luxury-safes', 'deposit-safes')
const DOUBLE_DOOR = ['uchida-double-door-safe', 'uchida-double-door-digital-safe']
const JEWELLERY = (p: Product) => p.category?.slug === 'jewellery-watch-interiors' || ['watch-winder-safe', 'marble-interior-jewellery-safe', 'uchida-red-safe-with-leather-drawers'].includes(p.slug)

const groups: { label: Record<Locale, string>; match: (p: Product) => boolean; note?: Record<Locale, string> }[] = [
  { label: { ar: 'خزائن صغيرة (حتى 55 سم ارتفاعًا)', en: 'Small safes (up to 55 cm high)' }, match: (p) => SAFES(p) && (heightOf(p) ?? 999) <= 55 },
  { label: { ar: 'خزائن مقاومة للحريق ساعة', en: 'Fire-resistant safes, 1 hour' }, match: (p) => fire(p) === 1 },
  { label: { ar: 'خزائن مقاومة للحريق ساعتين', en: 'Fire-resistant safes, 2 hours' }, match: (p) => fire(p) === 2 },
  {
    label: { ar: 'المجوهرات والساعات', en: 'Jewellery and watches' },
    match: JEWELLERY,
    note: { ar: 'خزائن المجوهرات المجهّزة سعرها حسب الطلب', en: 'fitted jewellery safes are priced on request' },
  },
  { label: { ar: 'خزائن المكاتب والخزائن الكبيرة', en: 'Office and large safes' }, match: (p) => officeSafes.includes(p.slug) },
  { label: { ar: 'خزائن ببابين', en: 'Double-door safes' }, match: (p) => DOUBLE_DOOR.includes(p.slug) },
  { label: { ar: 'صناديق النقود وخزائن المفاتيح', en: 'Cash boxes and key cabinets' }, match: inCategory('cash-boxes', 'key-cabinets') },
]

/** Price ranges by type, from the listed prices in the company sheet (products priced on request are left out). */
export function priceTable(products: Product[]) {
  const rows: Row[] = groups.flatMap(({ label, match, note }) => {
    const prices = products.filter(match).flatMap((p) => priceOf(p) ?? [])
    return prices.length ? [{ label, min: Math.min(...prices), max: Math.max(...prices), count: prices.length, note }] : []
  })
  const all = products.flatMap((p) => priceOf(p) ?? [])
  return { rows, min: Math.min(...all), max: Math.max(...all) }
}
