/**
 * Generates public/kelly-resume.pdf by printing the built /resume page.
 *
 * Run after `gatsby build`:  npm run build:pdf
 *
 * The site itself builds on Node 10, but Playwright needs a modern Node
 * (18+), so this step is kept separate from `gatsby build`. Browsers are
 * installed with:  npx playwright install chromium
 */

// Keep this file's syntax Node 10 compatible so the guard below can print.
const major = parseInt(process.versions.node.split(".")[0], 10)
if (major < 18) {
  console.error(
    `generate-resume-pdf requires Node 18 or newer (running ${process.version}).\n` +
      `The Gatsby build uses Node 10, so switch versions for this step, e.g.\n` +
      `  nvm use 20 && npm run build:pdf`
  )
  process.exit(1)
}

const fs = require("fs")
const http = require("http")
const path = require("path")

const PUBLIC_DIR = path.resolve(__dirname, "..", "public")
const OUTPUT = path.join(PUBLIC_DIR, "kelly-resume.pdf")

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript",
  ".json": "application/json",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
}

function resolveFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0])
  const target = path.normalize(path.join(PUBLIC_DIR, decoded))
  if (!target.startsWith(PUBLIC_DIR)) return null // no path traversal
  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    return path.join(target, "index.html")
  }
  return target
}

function startServer() {
  const server = http.createServer((req, res) => {
    const file = resolveFile(req.url)
    if (!file || !fs.existsSync(file)) {
      res.writeHead(404)
      res.end("Not found")
      return
    }
    const type = MIME_TYPES[path.extname(file)] || "application/octet-stream"
    res.writeHead(200, { "Content-Type": type })
    fs.createReadStream(file).pipe(res)
  })
  return new Promise(resolve => {
    server.listen(0, "127.0.0.1", () => resolve(server))
  })
}

async function main() {
  if (!fs.existsSync(path.join(PUBLIC_DIR, "resume", "index.html"))) {
    throw new Error(
      "public/resume/index.html not found. Run `npm run build` first."
    )
  }

  const { chromium } = require("playwright")
  const server = await startServer()
  const { port } = server.address()
  const browser = await chromium.launch()

  try {
    const page = await browser.newPage()
    await page.goto(`http://127.0.0.1:${port}/resume/`, {
      waitUntil: "networkidle",
    })
    // The email address is assembled client-side after hydration.
    await page.waitForSelector('a[href^="mailto:"]')
    await page.emulateMedia({ media: "print" })
    await page.evaluate(() => document.fonts.ready)

    await page.pdf({
      path: OUTPUT,
      format: "Letter",
      printBackground: true,
      preferCSSPageSize: true, // use @page margins from the print styles
    })
    console.log(`Wrote ${path.relative(process.cwd(), OUTPUT)}`)
  } finally {
    await browser.close()
    server.close()
  }
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
