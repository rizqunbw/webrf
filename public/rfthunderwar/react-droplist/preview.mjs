import { chromium } from "playwright-core"
import fs from "fs"
const base="/home/hatch/workspace/webrf-push/public/rfthunderwar/droplist/"
let js=fs.readFileSync(base+"droplist.js","utf8")
const data=fs.readFileSync(base+"drop-data.json","utf8")
const html=`<!doctype html><html><head><meta charset=utf8><style>body{background:#0a0a0c;margin:0;padding:30px;font-family:Arial}</style><style>${fs.readFileSync(base+"droplist.css","utf8")}</style></head><body>${fs.readFileSync(base+"droplist.html","utf8")}<script>window.__d=${data};const of=window.fetch;window.fetch=()=>Promise.resolve({json:()=>Promise.resolve(window.__d)})</script><script>${js}</script></body></html>`
fs.writeFileSync("/tmp/drop-preview.html",html)
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell"
const browser=await chromium.launch({executablePath:exe})
const page=await browser.newPage({viewport:{width:1000,height:800}})
await page.goto("file:///tmp/drop-preview.html"); await page.waitForTimeout(2500)
await page.click("text=Young Flym"); await page.waitForTimeout(1200)
console.log((await page.evaluate(()=>document.getElementById("thunder-droplist").innerText)).slice(0,900))
await page.screenshot({path:"/home/hatch/workspace/webrf-push/droplist-preview.png"})
await browser.close()
