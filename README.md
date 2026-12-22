# starleehoc.com

Starlee's field log: a closed handheld that opens to an entry page for a pixel bird, with six life stats and a section behind each one.

## Files
- `content.js` – the words, stats, health numbers, habits, outings, making, writing and music picks. Most weekly edits happen here.
- `index.html` – the page itself: layout, colors, fonts and behavior. See "Editing the design" below.
- `images/` – the bird sprite (`sprite.png`). See images/README.md to redraw it.
- `admin.html` – private page for connecting Spotify and removing notes (starleehoc.com/admin.html).
- `api/` – server routes for notes, cheers and Spotify. Leave these alone unless something breaks.
- `vercel.json` – a once-a-day job that saves recent Spotify plays.

## Editing the design (index.html)
The file is split into blocks, top to bottom, each with its own `<style>` followed by its HTML:
1. Colors and fonts: the `:root{...}` line near the top. `--shell` is the device color, `--trim` the yellow, `--paper` the screens, `--ink` the text.
2. The closed cover (`.cover`, the blinking `.light`).
3. The open device frame (`.device`, `.hinge`, `.page`).
4. The left page: bird window, name, tags, links, top song box, summary, Latest list.
5. The right page: the six stat bars and the Guestbook button.
6. The section views opened from each stat (Health, Habits, Outings, Making, Writing, Music, Guestbook).
7. Scripts at the bottom: the bird's drawing code, then the page logic.

Keep element ids (like `id="stats"` or `id="summary"`) when you restyle: the script fills those in. Keep the script blocks at the end.

To redesign with another tool, give it `index.html` (and `content.js` if it needs the data shape), ask it to keep the ids and the scripts working, then upload its result here with the same file name.

## Settings in Vercel
SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, ADMIN_TOKEN, CRON_SECRET, plus KV_REST_API_* from the Upstash Redis integration. Redeploy after changing any of them.

Spotify redirect address: `https://starleehoc.com/api/spotify/callback`
