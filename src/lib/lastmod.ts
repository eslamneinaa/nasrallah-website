/**
 * Real last-change dates for the sitemap, read from git at build time.
 *
 * - Product: its Sanity _updatedAt when the catalogue comes from Sanity; else
 *   the last edit of its catalogue entry, its figures row and its guide.
 * - Category / brand page: the newest of the products it lists, or of its own copy.
 * - Article / video: the later of its publish date and the last edit of its entry.
 * - Other pages: the last change of the files that hold their content.
 *
 * Never the build time: a line or file with uncommitted edits counts from the
 * file's own modification time, and a page with no date is left without one.
 * Needs the full git history (CI checks out with fetch-depth: 0).
 */
import { execFileSync } from 'node:child_process'
import { statSync } from 'node:fs'

const git = (args: string[]) => {
  try {
    return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] })
  } catch {
    return null
  }
}

/** When the file was last written on disk: the real date of edits not committed yet. */
const mtime = (file: string) => {
  try {
    return statSync(file).mtime
  } catch {
    return undefined
  }
}

const blameCache = new Map<string, { lines: string[]; times: (Date | undefined)[] } | null>()

/** Every line of a file with the time it was last changed. */
function blame(file: string) {
  if (!blameCache.has(file)) {
    const out = git(['blame', '--line-porcelain', '--', file])
    if (!out) blameCache.set(file, null)
    else {
      const lines: string[] = []
      const times: (Date | undefined)[] = []
      let time: Date | undefined
      let uncommitted = false
      for (const row of out.split('\n')) {
        if (/^[0-9a-f]{40} /.test(row)) uncommitted = row.startsWith('0000000000000000000000000000000000000000')
        else if (row.startsWith('committer-time ')) time = uncommitted ? mtime(file) : new Date(Number(row.slice(15)) * 1000)
        else if (row.startsWith('\t')) {
          lines.push(row.slice(1))
          times.push(time)
        }
      }
      blameCache.set(file, { lines, times })
    }
  }
  return blameCache.get(file)
}

export const latest = (dates: (Date | undefined)[]) => {
  const valid = dates.filter((d): d is Date => !!d && !Number.isNaN(d.getTime()))
  return valid.length ? new Date(Math.max(...valid.map((d) => d.getTime()))) : undefined
}

/** Lines made only of brackets and commas carry no content, so their edits (re-indenting, splitting) do not count. */
const structural = (line: string) => /^[\s{}[\](),]*$/.test(line)

function spanDate(b: { lines: string[]; times: (Date | undefined)[] }, open: number) {
  const indent = b.lines[open].length - b.lines[open].trimStart().length
  let end = open
  while (end + 1 < b.lines.length) {
    end++
    const l = b.lines[end]
    if (l.trim().startsWith('}') && l.length - l.trimStart().length === indent) break
  }
  return latest(b.times.slice(open, end + 1).filter((_, i) => !structural(b.lines[open + i])))
}

/**
 * The newest change inside every block of `file` that starts on a line
 * matching `start`, up to the line that closes it at the same indent.
 * A block written on one line counts as that line.
 */
export function blockDate(file: string, start: (line: string) => boolean): Date | undefined {
  const b = blame(file)
  if (!b) return undefined
  const dates: (Date | undefined)[] = []
  b.lines.forEach((line, i) => {
    if (!start(line)) return
    if (/\},?\s*$/.test(line) && line.includes('{')) {
      dates.push(b.times[i])
      return
    }
    dates.push(spanDate(b, i))
  })
  return latest(dates)
}

const fileCache = new Map<string, Date | undefined>()

/** When a file (or every file in a folder) last changed: its last commit, or its disk time if it has uncommitted edits. */
export function fileDate(file: string): Date | undefined {
  if (!fileCache.has(file)) {
    const dirty = git(['status', '--porcelain', '--', file])?.trim()
    const logged = git(['log', '-1', '--format=%cI', '--', file])?.trim()
    fileCache.set(file, latest([logged ? new Date(logged) : undefined, dirty ? mtime(file) : undefined]))
  }
  return fileCache.get(file)
}

/** An object in a list (its `{` on a line of its own) that contains `marker`, such as `slug: 'x'`. */
const entryDate = (file: string, marker: string) => {
  const b = blame(file)
  if (!b) return undefined
  const at = b.lines.findIndex((l) => l.includes(marker))
  if (at < 0) return undefined
  let open = at
  while (open > 0 && b.lines[open].trim() !== '{') open--
  return spanDate(b, open)
}

const keyed = (slug: string) => (line: string) => line.trimStart().startsWith(`'${slug}': {`)

/** A product: Sanity's _updatedAt if it has one, else its catalogue entry, figures row and guide. */
export const productLastmod = (slug: string, updatedAt?: string) =>
  updatedAt
    ? new Date(updatedAt)
    : latest([
        entryDate('src/lib/sample-data.ts', `slug: '${slug}'`),
        blockDate('src/lib/product-details.ts', keyed(slug)),
        blockDate('src/lib/product-guides.ts', keyed(slug)),
      ])

/** A category or collection: the newest of the products it lists, or of its own copy, guide and alias line. */
export const categoryLastmod = (slug: string, productDates: (Date | undefined)[]) =>
  latest([
    ...productDates,
    blockDate('src/lib/category-content.ts', keyed(slug)),
    blockDate('src/lib/category-guides.ts', keyed(slug)),
  ])

/** A brand page: the newest of the products it lists, or of its own entry. */
export const brandLastmod = (slug: string, productDates: (Date | undefined)[]) =>
  latest([...productDates, entryDate('src/lib/brands.ts', `slug: '${slug}'`)])

/** An article: its publish date, or a later edit of its entry. */
export const articleLastmod = (slug: string, published: Date) =>
  latest([published, entryDate('src/lib/articles-data.ts', `slug: '${slug}'`)]) ?? published

/** A video page: its upload date, or a later edit of its entry. */
export const videoLastmod = (id: string, uploaded: Date) => latest([uploaded, entryDate('src/lib/videos.ts', `id: '${id}'`)]) ?? uploaded

/** Each static page's text blocks in the dictionaries. */
const dictKeys: Record<string, string[]> = {
  '/': ['meta', 'hero', 'intro', 'featured', 'popular', 'tour', 'interiors', 'brands', 'why', 'sectors', 'clients', 'faq'],
  about: ['about'],
  products: ['products'],
  videos: ['videos'],
  'request-quote': ['quote'],
  contact: ['contact'],
  'safe-buying-guide': ['guide'],
  articles: ['articles'],
  'privacy-policy': ['privacy'],
}

const dictDate = (key: string) =>
  latest(['ar', 'en'].map((l) => blockDate(`src/i18n/dictionaries/${l}.ts`, (line) => line === `  ${key}: {`)))

/** Extra files that hold a static page's content. */
const contentFiles: Record<string, string[]> = {
  '/': ['src/app/(site)/[locale]/page.tsx', 'src/components/home'],
  'business-supply': ['src/lib/business-supply.ts'],
}

/** A static page: the files that hold its content (page file, dictionary text, content file). */
export const pageLastmod = (path: string) =>
  latest([
    ...(contentFiles[path] ?? []).map(fileDate),
    path === '/' ? undefined : fileDate(`src/app/(site)/[locale]/${path}/page.tsx`),
    ...(dictKeys[path] ?? []).map(dictDate),
  ])
