import { chromium } from "playwright-core"; import fs from "fs"
const base="/home/hatch/workspace/webrf-push/public/rfthunderwar/droplist/"
const html=`<!doctype html><html><head><meta charset=utf8><style>body{background:#0a0a0c;margin:0;padding:30px;font-family:Arial}</style><style>${fs.readFileSync(base+"droplist.css","utf8")}</style></head><body>${fs.readFileSync(base+"droplist.html","utf8")}<script>const D=${fs.readFileSync(base+"drop-data.json","utf8")},T=${fs.readFileSync(base+"tooltip-data.json","utf8")};T.items["n-riar"].iconUrl="file:///home/hatch/workspace/webrf-push/public/rfthunderwar/icons/booty/12.png";window.fetch=u=>Promise.resolve({json:()=>Promise.resolve(String(u).includes("tooltip")?T:D)})</script><script>${fs.readFileSync(base+"droplist.js","utf8")}</script></body></html>`
fs.writeFileSync("/tmp/drop-preview.html",html)
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell"
const b=await chromium.launch({executablePath:exe}); const p=await b.newPage({viewport:{width:1000,height:800}})
await p.goto("file:///tmp/drop-preview.html"); await p.waitForTimeout(2000); await p.click("text=Young Flym"); await p.waitForTimeout(1000)
await p.hover("text=Riar"); await p.waitForTimeout(800)
console.log(await p.evaluate(()=>{const e=[...document.querySelectorAll("div")].find(x=>getComputedStyle(x).position=="fixed");return e?e.getAttribute("style")+" || "+getComputedStyle(e).border:"none"}))
await p.screenshot({path:"/home/hatch/workspace/webrf-push/droplist-preview.png"}); await b.close()
