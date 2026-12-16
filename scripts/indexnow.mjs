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

  let urls
  let mode
  if (args[0] === '--all') {
    urls = [...sitemap.keys()]
    mode = 'all'
  } else if (args.length) {
    urls = [...new Set(args)]
    mode = 'listed'
    const dropped = urls.filter((u) => !sitemap.has(u))
    if (dropped.length) {
      console.log(`IndexNow: skipped ${dropped.length} URL(s) not in the sitemap, e.g. ${dropped.slice(0, 3).join(', ')}`)
      urls = urls.filter((u) => sitemap.has(u))
    }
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

  let ok = true
  for (let i = 0; i < urls.length; i += BATCH) {
    const urlList = urls.slice(i, i + BATCH)
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${key}.txt`, urlList }),
    })
    // 200 = accepted, 202 = accepted while the key is checked; anything else is reported but
    // does not fail a deploy that already went live.
    console.log(`IndexNow: ${urlList.length} URL(s) submitted (${mode}), HTTP ${res.status}`)
    if (res.status !== 200 && res.status !== 202) {
      ok = false
      console.log(await res.text())
    }
  }

  // Remember what was sent, so the next run sends only later changes. A failed send keeps
  // the old state, so those pages are tried again next time.
  if (ok) {
    const state = readState() ?? new Map()
    for (const url of urls) state.set(url, sitemap.get(url))
    if (mode === 'changed' || mode === 'all') for (const url of state.keys()) if (!sitemap.has(url)) state.delete(url)
    writeState(state)
  }
}

await main()
