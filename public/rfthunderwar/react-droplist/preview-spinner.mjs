import { chromium } from "playwright-core"
import fs from "fs"
const base="/home/hatch/workspace/webrf-push/public/rfthunderwar/"
const loader=fs.readFileSync(base+"rate/loader.html","utf8").split("<script>")[0]
const html=`<!doctype html><html><head><meta charset=utf8><style>body{background:#0a0a0c;margin:0;padding:30px;font-family:Arial;color:#888}</style><style>${fs.readFileSync(base+"droplist/droplist.css","utf8")}</style></head><body>
<p>Loader placeholder (sebelum fetch):</p>${loader}
<p>Feature placeholder / droplist loading:</p>${fs.readFileSync(base+"droplist/droplist.html","utf8")}
<script>window.fetch=()=>new Promise(()=>{})</script><script>${fs.readFileSync(base+"droplist/droplist.js","utf8")}</script></body></html>`
fs.writeFileSync("/tmp/spinner-preview.html",html)
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell"
const browser=await chromium.launch({executablePath:exe})
const page=await browser.newPage({viewport:{width:900,height:520}})
await page.goto("file:///tmp/spinner-preview.html"); await page.waitForTimeout(900)
console.log("svgs:", await page.evaluate(()=>document.querySelectorAll("svg").length),
  "spinnerClass:", await page.evaluate(()=>!!document.querySelector(".animate-spin")),
  "bodyText:", JSON.stringify(await page.evaluate(()=>document.body.innerText)))
await page.screenshot({path:"/home/hatch/workspace/webrf-push/spinner-preview.png"})
await browser.close()
