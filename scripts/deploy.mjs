/**
 * Production deploy: `npm run deploy` (after `npm run build`).
 *
 *   1. records the live sitemap as the IndexNow baseline, if there is no state yet
 *   2. deploys out/ to Cloudflare Pages
 *   3. waits until the live /sitemap.xml is the one just built (a deploy can report
 *      success before the domain serves it)
 *   4. after 60 s, sends IndexNow the URLs whose lastmod changed since the last send,
 *      each checked live first (200, no noindex)
 *
 *   npm run deploy -- --commit-message="Scheduled build 2026-12-16"
 */
import { execFileSync, execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const SITE = 'https://nasrallahtrading.com'
const WRANGLER = 'wrangler@4.157.0'
const node = (...args) => execFileSync(process.execPath, args, { stdio: 'inherit' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

node('scripts/indexnow.mjs', '--baseline')

const extra = process.argv.slice(2).filter((a) => a.startsWith('--commit-message='))
const deployArgs = ['--yes', WRANGLER, 'pages', 'deploy', 'out', '--project-name=nasrallah-website', '--branch=main', '--commit-dirty=true', ...extra]
if (process.platform === 'win32') {
  // npx is a .cmd file on Windows, which only a shell can start; quote each argument for it.
  execSync(['npx', ...deployArgs].map((a) => (/[\s"]/.test(a) ? `"${a.replace(/"/g, '\\"')}"` : a)).join(' '), { stdio: 'inherit' })
} else {
  execFileSync('npx', deployArgs, { stdio: 'inherit' })
}

const built = readFileSync('out/sitemap.xml', 'utf8').trim()
let live = false
for (let i = 0; i < 30 && !live; i++) {
  if (i) await sleep(20_000)
  const res = await fetch(`${SITE}/sitemap.xml?nocache=${Date.now()}`).catch(() => null)
  live = !!res?.ok && (await res.text()).trim() === built
}
if (!live) {
  // exitCode, not process.exit(): on Windows exiting while fetch's sockets close can crash Node.
  console.log('::warning::The live sitemap is still not the one just deployed after 10 minutes; IndexNow was not sent. Redeploy, then run npm run indexnow.')
  process.exitCode = 1
} else {
  console.log('Deploy is live.')
  try {
    node('scripts/indexnow.mjs', '--after-deploy')
  } catch {
    console.log('IndexNow failed; the deploy itself is live.')
  }
}
