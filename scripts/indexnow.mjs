/**
 * Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver…) which
 * pages changed, so they reach Bing, ChatGPT search and Copilot without
 * waiting for a crawl.
 *
 *   npm run indexnow                 pages whose sitemap lastmod changed since the last send
 *   npm run indexnow -- --all        every URL in the sitemap
 *   npm run indexnow -- <url>...     just these URLs
 *   node scripts/indexnow.mjs --baseline   (used by scripts/deploy.mjs before a deploy)
 *
 * The sitemap read is out/sitemap.xml, the one just built and deployed (or the
 * live /sitemap.xml when there is no build). Only URLs listed in it are ever
 * sent, so IndexNow is never handed a page that answers 404.
 *
 * What was last sent (url → lastmod) is kept in .indexnow-state.json (not in
 * git; GitHub Actions keeps it in its cache). With no state yet, --baseline
 * records the live sitemap before a deploy, so the first run after it still
 * sends exactly what that deploy changed.
 *
 * Before anything is sent, each URL is fetched from the live site (cache-busting query,
 * no-store): only URLs answering 200 with no "noindex" (robots meta or X-Robots-Tag) go
 * out. The rest are held back, re-checked up to 5 times 2 minutes apart, then left
 * unsent for the next run. Every URL sent or held back is logged with the reason.
 * `--after-deploy` (used by scripts/deploy.mjs) waits 60 s before the first check.
 *
 * The key is the public/<key>.txt file served at the site root.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

const SITE = 'https://nasrallahtrading.com'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const STATE = '.indexnow-state.json'
const BATCH = 10_000 // the protocol's limit per request

const key = readdirSync('public')
  .find((f) => /^[0-9a-f]{32}\.txt$/.test(f))
  ?.replace('.txt', '')
if (!key) throw new Error('No IndexNow key file in public/')

/** url → lastmod ('' when a URL has none) from a sitemap's XML. */
function parseSitemap(xml) {
  const entries = new Map()
  for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]
    if (loc) entries.set(loc.trim(), block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() ?? '')
  }
  return entries
}

async function liveSitemap() {
  const res = await fetch(`${SITE}/sitemap.xml?nocache=${Date.now()}`)
  if (!res.ok) throw new Error(`Could not read ${SITE}/sitemap.xml: HTTP ${res.status}`)
  return parseSitemap(await res.text())
}

const readState = () => (existsSync(STATE) ? new Map(Object.entries(JSON.parse(readFileSync(STATE, 'utf8')))) : null)
const writeState = (entries) => writeFileSync(STATE, JSON.stringify(Object.fromEntries(entries), null, 1) + '\n')

const FIRST_CHECK_DELAY_MS = 60_000
const RETRIES = 5
const RETRY_WAIT_MS = 2 * 60_000
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/**
 * Why a URL must not be sent yet: [] when it answers 200 from the live site (fresh, past
 * any cache) with no "noindex" in its X-Robots-Tag header or robots meta tag. Sending a
 * page before it is live makes Bing fetch our 404 page, which is noindex.
 */
async function check(url) {
  const fresh = new URL(url)
  fresh.searchParams.set('indexnow-check', String(Date.now()))
  try {
    const res = await fetch(fresh, {
      cache: 'no-store',
      redirect: 'manual',
      headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' },
    })
    const reasons = []
    if (res.status !== 200) reasons.push(`HTTP ${res.status}`)
    if (/noindex/i.test(res.headers.get('x-robots-tag') ?? '')) reasons.push('X-Robots-Tag: noindex')
    const html = await res.text()
    const robotsMeta = [...html.matchAll(/<meta\b[^>]*>/gi)]
      .map((m) => m[0])
      .some((tag) => /\bname\s*=\s*["']?(robots|bingbot)\b/i.test(tag) && /\bcontent\s*=\s*["'][^"']*noindex/i.test(tag))
    if (robotsMeta) reasons.push('robots meta: noindex')
    return reasons
  } catch (error) {
    return [`fetch failed: ${error.message}`]
  }
}

/** Checks URLs six at a time; url → reasons. */
async function checkAll(urls) {
  const results = new Map()
  const queue = [...urls]
  await Promise.all(
    Array.from({ length: Math.min(6, queue.length) }, async () => {
      while (queue.length) {
        const url = queue.shift()
        results.set(url, await check(url))
      }
    }),
  )
  return results
}

// No process.exit() anywhere: on Windows it can crash Node while fetch's sockets are closing.
async function main() {
  const args = process.argv.slice(2)

  if (args[0] === '--baseline') {
    if (readState()) console.log('IndexNow: state already recorded')
    else {
      writeState(await liveSitemap())
      console.log('IndexNow: recorded the live sitemap as the baseline')
    }
    return
  }

  const sitemap = existsSync('out/sitemap.xml') ? parseSitemap(readFileSync('out/sitemap.xml', 'utf8')) : await liveSitemap()
  const listedUrls = args.filter((a) => !a.startsWith('--'))

  let urls
  let mode
  if (args.includes('--all')) {
    urls = [...sitemap.keys()]
    mode = 'all'
  } else if (listedUrls.length) {
    urls = [...new Set(listedUrls)]
    mode = 'listed'
  } else {
    const sent = readState()
    if (!sent) {
      // Nothing to compare with: remember this sitemap so the next deploy sends only what it changes.
      writeState(sitemap)
      console.log('IndexNow: no previous state; recorded the current sitemap (use --all to send everything)')
      return
    }
    urls = [...sitemap].filter(([url, lastmod]) => sent.get(url) !== lastmod).map(([url]) => url)
    mode = 'changed'
  }

  if (!urls.length) {
    console.log('IndexNow: nothing changed since the last send')
    return
  }

  // Right after a deploy, give the edge cache a minute to serve the new build before checking.
  if (args.includes('--after-deploy')) {
    console.log(`IndexNow: waiting ${FIRST_CHECK_DELAY_MS / 1000} s for the edge cache before checking ${urls.length} URL(s)`)
    await sleep(FIRST_CHECK_DELAY_MS)
  }

  // Never sent: URLs outside the sitemap (a typo, an internal file). They are held back for good.
  let pending = urls
  const notListed = urls.filter((u) => !sitemap.has(u))
  if (notListed.length) pending = urls.filter((u) => sitemap.has(u))

  const state = readState() ?? new Map()
  const sentNow = []
  const send = async (list) => {
    let ok = true
    for (let i = 0; i < list.length; i += BATCH) {
      const urlList = list.slice(i, i + BATCH)
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${key}.txt`, urlList }),
      })
      // 200 = accepted, 202 = accepted while the key is checked; anything else is reported but
      // does not fail a deploy that already went live, and those URLs stay unsent.
      console.log(`IndexNow: ${urlList.length} URL(s) submitted (${mode}), HTTP ${res.status}`)
      for (const url of urlList) console.log(`  sent: ${url}`)
      if (res.status !== 200 && res.status !== 202) {
        ok = false
        console.log(await res.text())
        continue
      }
      // Remember what was sent, so the next run sends only later changes.
      for (const url of urlList) state.set(url, sitemap.get(url))
      sentNow.push(...urlList)
    }
    if (mode !== 'listed') for (const url of state.keys()) if (!sitemap.has(url)) state.delete(url)
    writeState(state)
    return ok
  }

  // Check each URL on the live site; send only those that are live and indexable, and
  // re-check the rest up to RETRIES times, RETRY_WAIT_MS apart.
  let held = new Map()
  for (let attempt = 0; attempt <= RETRIES && pending.length; attempt++) {
    if (attempt) {
      console.log(`IndexNow: re-checking ${pending.length} held URL(s) in ${RETRY_WAIT_MS / 60000} min (retry ${attempt} of ${RETRIES})`)
      await sleep(RETRY_WAIT_MS)
    }
    const results = await checkAll(pending)
    const ready = pending.filter((u) => !results.get(u).length)
    held = new Map(pending.filter((u) => results.get(u).length).map((u) => [u, results.get(u)]))
    if (ready.length) await send(ready)
    pending = [...held.keys()]
  }

  for (const url of notListed) {
    const reasons = (await checkAll([url])).get(url)
    held.set(url, ['not in the sitemap', ...reasons])
  }
  if (held.size) {
    console.log(`IndexNow: held back ${held.size} URL(s), not marked as sent (left for the next run):`)
    for (const [url, reasons] of held) console.log(`  held: ${url} (${reasons.join('; ')})`)
  }
  console.log(`IndexNow: done, ${sentNow.length} sent, ${held.size} held back`)
}

await main()
