// Build semua fitur "Coming soon" Thunder jadi bundle React 1 file per fitur,
// sama kayak react-rate/react-droplist. Jalanin: npm run build
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const here = path.dirname(fileURLToPath(import.meta.url))
const features = ["news", "guides", "downloads", "patchlogs", "donatelist",
  "npclist", "combine", "newcharacter", "miscellaneous", "rules"]
const cssTemplate = fs.readFileSync(path.join(here, "src/index.css"), "utf8")
const bin = (name) => path.join(here, "node_modules/.bin", name)

for (const f of features) {
  const outDir = path.join(here, "../public/rfthunderwar", f)
  const tmpCss = path.join(here, `.tmp-${f}.css`)
  fs.writeFileSync(tmpCss, cssTemplate.replaceAll("__FEATURE__", f))
  execFileSync(bin("tailwindcss"), ["-i", tmpCss, "-o", path.join(outDir, `${f}.css`), "--minify"], { stdio: "inherit" })
  fs.rmSync(tmpCss)
  execFileSync(bin("esbuild"), [
    path.join(here, "src/entries", `${f}.tsx`),
    "--bundle", "--minify", "--format=iife", "--target=es2020",
    `--alias:@=${path.join(here, "src")}`,
    `--outfile=${path.join(outDir, `${f}.js`)}`,
  ], { stdio: "inherit" })
  fs.writeFileSync(path.join(outDir, `${f}.html`),
    `<!-- RF Thunder ${f}: React asli (shadcn Badge/Separator + Animate UI/Motion + Lucide) di-bundle 1 file ${f}.js. Source: react-features/ -->\n` +
    `<section id="thunder-${f}"><div id="thunder-${f}-root"><div class="thunder-spinner" role="status" aria-label="Loading"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg></div></div></section>\n`)
  console.log(f, fs.statSync(path.join(outDir, `${f}.js`)).size, "byte js,",
    fs.statSync(path.join(outDir, `${f}.css`)).size, "byte css")
}
