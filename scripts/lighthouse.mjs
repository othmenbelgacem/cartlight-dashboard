// Measures the main pages with Lighthouse (desktop) on the built app and prints one table.
//
//   npm run lighthouse                 all five main pages, 3 runs each, median score
//   npm run lighthouse -- /orders      only the pages you list
//   RUNS=1 npm run lighthouse          one run per page (faster, but less steady)
//
// It needs Google Chrome installed. Lighthouse is fetched with npx and is not added to the project.
import { spawn, spawnSync } from 'node:child_process'
import { preview } from 'vite'

const LIGHTHOUSE = 'lighthouse@13.6.0'
const PORT = 4174
const RUNS = Math.max(1, Number(process.env.RUNS) || 3)
const CHROME_FLAGS = process.env.LH_CHROME_FLAGS || '--headless=new'
const PAGES = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ['/', '/orders', '/products', '/customers', '/analytics']

const median = (numbers) => [...numbers].sort((a, b) => a - b)[Math.floor(numbers.length / 2)]

// Runs without blocking, so the preview server in this same script can still answer Lighthouse.
function runLighthouse(url) {
  const command =
    `npx --yes ${LIGHTHOUSE} ${url} --preset=desktop --quiet --output=json --output-path=stdout ` +
    `--only-categories=performance,accessibility,best-practices ` +
    `--chrome-flags="${CHROME_FLAGS}"`
  return new Promise((resolve, reject) => {
    const child = spawn(command, { shell: true })
    let output = ''
    let errors = ''
    child.stdout.on('data', (chunk) => (output += chunk))
    child.stderr.on('data', (chunk) => (errors += chunk))
    child.on('close', () => {
      const start = output.indexOf('{')
      if (start < 0) reject(new Error(`Lighthouse gave no result. ${errors.slice(-400)}`))
      else resolve(JSON.parse(output.slice(start)))
    })
  })
}

const build = spawnSync('npm run build', { shell: true, stdio: 'inherit' })
if (build.status !== 0) process.exit(build.status ?? 1)

const server = await preview({ preview: { port: PORT, strictPort: true, open: false } })
const rows = []
try {
  for (const page of PAGES) {
    const runs = []
    for (let run = 1; run <= RUNS; run += 1) {
      process.stdout.write(`${page} run ${run}/${RUNS}\n`)
      const { categories, audits } = await runLighthouse(`http://localhost:${PORT}${page}`)
      runs.push({
        performance: Math.round(categories.performance.score * 100),
        accessibility: Math.round(categories.accessibility.score * 100),
        bestPractices: Math.round(categories['best-practices'].score * 100),
        fcp: audits['first-contentful-paint'].numericValue,
        lcp: audits['largest-contentful-paint'].numericValue,
        tbt: audits['total-blocking-time'].numericValue,
        cls: audits['cumulative-layout-shift'].numericValue,
      })
    }
    const pick = (key) => median(runs.map((entry) => entry[key]))
    rows.push({
      Page: page,
      Performance: pick('performance'),
      Accessibility: pick('accessibility'),
      'Best practices': pick('bestPractices'),
      'FCP (s)': (pick('fcp') / 1000).toFixed(2),
      'LCP (s)': (pick('lcp') / 1000).toFixed(2),
      'TBT (ms)': Math.round(pick('tbt')),
      CLS: pick('cls').toFixed(3),
    })
  }
} finally {
  await server.close()
}

console.log(
  `\nLighthouse desktop, median of ${RUNS} run(s) per page. Goal: Performance 90 or more.\n`,
)
console.table(rows)
