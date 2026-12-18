# webrf — website RF, satu folder per server

Struktur: `public/<server>/`, satu folder per server.
Sekarang isinya cuma RF Thunder:

- `public/rfthunderwar/` — website RF Thunder (rfthunderwar.com) (news, guides, downloads, rate,
  patchlogs, donatelist, droplist, npclist, combine; satu folder per fitur)

RF Nevermind TIDAK dipindah ke sini — tetap di repo webnvm.
Server baru nanti = folder baru di `public/`, jangan taro file website
langsung di `public/`. Edit lewat GitHub, deploy `public/`.
Rates/prices TBA sampai owner set — jangan ngarang angka.

Sistem loader sama kayak webnvm: tiap fitur rfthunderwar punya
`loader.html` (paste sekali di CKEditor rfthunderwar.com) yang polling
GitHub dan narik html/css/js fitur itu sendiri. Detail:
`public/rfthunderwar/LOADERS.md`.
