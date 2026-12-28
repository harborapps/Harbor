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

Dirt Exotic Racing, the rally game, lives in `dirt-exotic-racing/` (plain HTML and scripts, no build step). `loose-surface/` only forwards its old link.

Sin City Eats, the Las Vegas delivery game, lives in `sin-city-eats/`. Its source is in `sin-city-eats/src/`; after changing it, run `npm install` and `npm run build` there to refresh `sin-city-eats/assets/` (don't commit `node_modules`).

Car Projects is `car.html`, which links to AutoPsy (its download page is `app.html?id=autopsy`; entries in `apps.js` with `section: "car"` stay off the main page), the AI Car Computer, ECU32 Flasher and to `carphone.html` (the three car phone projects). Edit the `APPS` list in each page to change its squares.

Tech Projects is `tech.html`. It shows every entry in `apps.js` with `section: "tech"` (TeleScan and Night Vision), so add new ones there.

## Sub pages

Knowledge (`knowledge.html`), Financial (`money.html`), Fun & Creative (`fun.html`), Games (`games.html`), Tech Projects (`tech.html`) and Car Projects (`car.html`) each show the apps in `apps.js` whose `section` matches the page. To move an app onto one of them, give it that `section`, and a matching `back` if it has a download page.
