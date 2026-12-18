# RF Thunder — loaders (sistem sama kayak webnvm)

Semua fitur disangkutin pake loader: paste isi `loader.html` fitur itu
SEKALI di CKEditor halaman rfthunderwar.com-nya, abis itu loader narik
`<fitur>.html` + `<fitur>.css` + `<fitur>.js` dari GitHub
(rizqunbw/webrf, `public/rfthunderwar/<fitur>/`) sendiri dan auto-refresh
tiap ada commit baru — polling API GitHub tiap 1 detik pake ETag (304 =
gak berubah), fetch raw dipin ke SHA commit, inject inline (raw GitHub
text/plain+nosniff, jadi <link>/<script src> ditolak browser), fallback
branch main kalo API gagal. Edit konten cukup di html/css/js-nya,
loader gak usah dipaste ulang.

| Fitur | Loader yang dipaste sekali |
|---|---|
| News | `news/loader.html` |
| Guides | `guides/loader.html` |
| Downloads | `downloads/loader.html` |
| Server Rate | `rate/loader.html` |
| Patch Logs | `patchlogs/loader.html` |
| Donate List | `donatelist/loader.html` |
| Drop List | `droplist/loader.html` |
| NPC List | `npclist/loader.html` |
| Combine | `combine/loader.html` |
| New Character Rewards | `newcharacter/loader.html` |
| Miscellaneous | `miscellaneous/loader.html` |
| Server Rules | `rules/loader.html` |

CSS tiap fitur scoped `#thunder-<fitur>` biar gak bocor ke site.
Homepage `index.html` nav-nya juga nunjuk ke loader tiap fitur.

## Stack semua fitur (2026-12-18)
Semua 12 fitur sekarang React asli + shadcn/ui + Animate UI/Motion + Lucide,
di-bundle 1 file JS per fitur (kayak rate/droplist):
- `rate/` source `react-rate/` (di folder ini), `droplist/` source `react-droplist/`
- 10 fitur lain (news, guides, downloads, patchlogs, donatelist, npclist,
  combine, newcharacter, miscellaneous, rules) source `react-features/` (di folder ini)
  (komponen bareng `src/feature.tsx`, entry per fitur `src/entries/`,
  build `npm run build`). Isinya tetap "Coming soon" sampe owner nentuin.
Loader: kalo HTML berubah, JS dijalanin ulang biar React mount lagi
(loader lama yang udah kepaste di CMS tetap jalan karena HTML+JS berubah
bareng; loader.html baru ini buat paste berikutnya).
