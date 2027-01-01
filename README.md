# Harbor

One page that links to every web app I've built. Each app gets a square with its icon, name and a short description, two squares across; scroll down to see more.

## Host it on GitHub Pages

1. Create a new public repo named `Harbor` and upload everything in this folder (keep the `icons` folder).
2. In the repo, open **Settings → Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, then **Save**.
3. After a minute the site is live at `https://harborapps.github.io/Harbor/`.

## Add or change an app

All apps live in `apps.js`. Put the icon in `icons/` and add an entry:

- **Web app only:** give it a `web` link. Its square opens the web app directly.
- **Has a download:** also give it an `android` link (use a `releases/latest/download/...` link so it always gets the newest build). Its square opens `app.html?id=<id>`, which offers the web app and the download.
- **A project page (like a GitHub repo):** give it a `link`. Its square opens the link directly.
- **Neither yet:** leave both out and it shows as a "Coming soon" square, always at the end of the page.

Downwind, the hunting game, lives in this repo in `downwind/` (`spoor/` only forwards old links to it). Vanish has its own page in `vanish/`, and the Tip Jar is `tip.html` (edit its list to add payment methods).

Dirt Exotic Racing, the rally game, lives in `dirt-exotic-racing/` (plain HTML and scripts, no build step). `loose-surface/` only forwards its old link. Its leaderboard (`scores.js`) uses a Convex database in the Macaly app "Dirt Exotic Racing leaderboard", which holds a copy of `track.js` and `stages.js` to check times: if a stage changes here, update that copy too.

Sin City Eats, the Las Vegas delivery game, lives in `sin-city-eats/`. Its source is in `sin-city-eats/src/`; after changing it, run `npm install` and `npm run build` there to refresh `sin-city-eats/assets/` (don't commit `node_modules`). Missions and the story are in `src/missions.ts` (character jobs in `src/jobs1.ts` and `src/jobs.ts`, casino heists and insurance jobs in `src/heists.ts`), the outskirts in `src/outer.ts` (the speedway code is there too, but switched off), Adam, Joel, Red, Gray Cat, Kenny and the glass truck in `src/crew.ts`, car shapes in `src/fleet.ts` and `src/bikes.ts`, interiors in `src/places.ts`, conversations in `src/folk.ts`, the jail scene in `src/jail.ts`, texts and endings in `src/phone.ts`, prices for homes, businesses and clothes in `src/extra.ts`.

Car Projects is `car.html`, which links to AutoPsy (its download page is `app.html?id=autopsy`; entries in `apps.js` with `section: "car"` stay off the main page), the AI Car Computer, ECU32 Flasher and to `carphone.html` (the three car phone projects). Edit the `APPS` list in each page to change its squares.

Tech Projects is `tech.html`. It shows every entry in `apps.js` with `section: "tech"` (TeleScan and Night Vision), so add new ones there.

## Geometric Sculptures

`sculptures/` holds the printable metal art templates (plain HTML, no build step). People pick an animal or object, then a style, then a size. Everything it shows is listed in `sculptures/data.js`.

To add a sculpture or a new style of one, add its entry in `data.js` and put these files in place, named `<id>-<style>`:

- `sculptures/files/deer-welded.pdf`: the printable PDF
- `sculptures/img/deer-welded.webp` and `deer-welded-exploded.webp`: the two pictures
- `sculptures/pieces/deer-welded.json`: the pieces, as `{"parts":[{"n":"1","cut":2,"use":"body","page":3,"pts":[[x,y],...]}]}` in inches at the printed size (an optional `fold` holds the two ends of a bend line)

A style that isn't in `STYLES` yet needs a line there too. Set `fullSize: false` if the PDF's drawings are reduced instead of life size.

## Sub pages

Knowledge (`knowledge.html`), Financial (`money.html`), Fun & Creative (`fun.html`), Games (`games.html`), Tech Projects (`tech.html`) and Car Projects (`car.html`) each show the apps in `apps.js` whose `section` matches the page. To move an app onto one of them, give it that `section`, and a matching `back` if it has a download page.

## Comments box (sends to Telegram)

The comments box at the bottom of the main page sends each comment to your Telegram through a small Cloudflare Worker in `comments-worker/`. The box stays hidden until the worker is set up.

1. **Make the bot.** In Telegram, message **@BotFather**, send `/newbot`, pick a name, and copy the token it gives you. Then open your new bot and send it any message (for example "hi").
2. **Deploy the worker.** In Cloudflare: **Workers & Pages → Create → Import a repository → `harborapps/Harbor`**. Set the **root directory** to `comments-worker`, keep the name `harbor-comments`, and use the deploy command `npx wrangler deploy`.
3. **Add the token.** In the worker's **Settings → Variables and Secrets**, add a secret `TELEGRAM_BOT_TOKEN` with the BotFather token.
4. **Get your chat id.** Open `https://harbor-comments.harborapps.workers.dev/chat-id`. It shows your chat id. Add it as a second secret, `TELEGRAM_CHAT_ID`. (The helper turns itself off once this is set.)
5. Reload Harbor. The comments box appears; send a test comment.

Comments are limited to 1,000 characters, one per visitor every 30 seconds, only from harborapps.github.io, with a hidden spam trap.
