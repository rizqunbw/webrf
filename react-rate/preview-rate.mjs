import { chromium } from "playwright-core"
import fs from "fs"
const base = "/home/hatch/workspace/webrf-push/public/rfthunderwar/rate/"
const html = `<!doctype html><html><head><meta charset=utf8><style>body{background:#0a0a0c;margin:0;padding:40px;font-family:Arial}</style><style>${fs.readFileSync(base+"rate.css","utf8")}</style></head><body>${fs.readFileSync(base+"rate.html","utf8")}<script>${fs.readFileSync(base+"rate.js","utf8")}</script></body></html>`
fs.writeFileSync("/tmp/rate-preview.html", html)
const exe = process.env.HOME + "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell"
const browser = await chromium.launch({ executablePath: exe })
const page = await browser.newPage({ viewport: { width: 1100, height: 420 } })
await page.goto("file:///tmp/rate-preview.html")
await page.waitForTimeout(4000)
console.log(await page.evaluate(() => document.getElementById("thunder-rate").innerText))
await page.screenshot({ path: "/home/hatch/workspace/webrf-push/rate-preview.png" })
await browser.close()
