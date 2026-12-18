import { chromium } from "playwright-core"
import fs from "fs"
const feats = ["news", "guides", "downloads", "patchlogs", "donatelist",
  "npclist", "combine", "newcharacter", "miscellaneous", "rules"]
const base = "/home/hatch/workspace/webrf-push/public/rfthunderwar/"
let body = "", styles = "", scripts = ""
for (const f of feats) {
  styles += fs.readFileSync(`${base}${f}/${f}.css`, "utf8") + "\n"
  body += `<h3 style="color:#71717a;font-size:13px;margin:26px 0 0">${f}</h3>` + fs.readFileSync(`${base}${f}/${f}.html`, "utf8")
  scripts += `<script>${fs.readFileSync(`${base}${f}/${f}.js`, "utf8")}</script>`
}
const html = `<!doctype html><html><head><meta charset=utf8><style>body{background:#0a0a0c;margin:0;padding:40px;font-family:Arial;color:#fafafa}</style><style>${styles}</style></head><body>${body}${scripts}</body></html>`
fs.writeFileSync("/tmp/features-preview.html", html)
const exe = process.env.HOME + "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell"
const browser = await chromium.launch({ executablePath: exe })
const page = await browser.newPage({ viewport: { width: 1100, height: 1400 } })
page.on("pageerror", (e) => console.log("PAGEERROR", e.message))
await page.goto("file:///tmp/features-preview.html")
await page.waitForTimeout(3500)
for (const f of feats) {
  console.log(f, JSON.stringify(await page.evaluate((id) =>
    document.getElementById("thunder-" + id)?.innerText.replace(/\n/g, " | "), f)))
}
await page.screenshot({ path: "/home/hatch/workspace/webrf-push/features-preview.png", fullPage: true })
await browser.close()
