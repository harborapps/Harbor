/* Every app on Harbor lives in this one list. index.html (the squares) and app.html (the download pages) both read it.

   How a square behaves:
   - web only (no android)        -> opens the web app directly, no extra page.
   - has a download (android)     -> opens app.html?id=<id>, which offers the web app and the download.
   - page set                     -> opens that page instead (Tip Jar, Vanish's own page, and the Knowledge, Financial, Fun & Creative, Games, Tech and Car pages).
   - link only                    -> opens the link directly (hardware projects on GitHub).
   - no web, no android, no page  -> "Coming soon" square, always shown at the end.

   Fields: id, name, icon, desc (short, for the square), about (one or two sentences for the app page),
           web (web app URL), android (APK link that always points to the newest release), page,
           link (a plain link, e.g. a GitHub project, opened directly),
           section (shown on <section>.html instead of the main page: knowledge, money, fun, games, tech, car), back (where app.html's back link goes). */
const APPS = [
  { id: "tip", name: "Tip Jar", icon: "icons/tipjar.svg", page: "tip.html",
    desc: "Like the apps? Chip in to help keep them free." },

  { id: "vanish", name: "Vanish", icon: "icons/vanish.svg", page: "vanish/",
    desc: "Gets data brokers to delete what they hold on you.",
    web: "vanish/app/",
    android: "https://github.com/harborapps/Vanish-Data/releases/latest/download/Vanish.apk" },

  { id: "knowledge", name: "Knowledge", icon: "icons/knowledge.svg", page: "knowledge.html",
    desc: "Grow, learn and plan: Shell, Spark, Mindbound, Little Steps, Recipes." },

  { id: "shell", name: "Shell", icon: "icons/shell.png", section: "knowledge", back: "knowledge.html",
    desc: "Private personal growth across the six areas of life.",
    about: "A private personal growth app built around the six areas of life: short lessons, a daily planner, journal and check-ins. Everything stays on your device.",
    web: "https://harborapps.github.io/Successful-life/",
    android: "https://github.com/harborapps/Successful-life/releases/latest/download/successful-life-arm64.apk" },

  { id: "spark", name: "Spark", icon: "icons/spark.svg", section: "knowledge", back: "knowledge.html",
    desc: "Random ideas, one tap at a time.",
    about: "Random ideas on tap: open-loop hooks, self-improvement ideas and creative prompts, plus short lessons and quizzes.",
    web: "https://harborapps.github.io/Spark/",
    android: "https://github.com/harborapps/Spark/releases/latest/download/app-release.apk" },

  { id: "mindbound", name: "Mindbound", icon: "icons/mindbound.svg", section: "knowledge", back: "knowledge.html",
    desc: "One or two great ideas from great books, every day.",
    web: "https://harborapps.github.io/MindBound/" },

  { id: "littlesteps", name: "Little Steps", icon: "icons/little-steps.png", section: "knowledge", back: "knowledge.html",
    desc: "A baby planner for both parents, bump to toddler.",
    about: "A shared baby planner for both parents, from pregnancy through the toddler years.",
    web: "https://harborapps.github.io/Little-Steps/",
    android: "https://github.com/harborapps/Little-Steps/releases/latest/download/LittleSteps.apk" },

  { id: "recipes", name: "Recipes", icon: "icons/recipes.svg", section: "knowledge", back: "knowledge.html",
    desc: "Step-by-step recipes you can check off as you cook.",
    web: "https://harborapps.github.io/Recipes/" },

  { id: "money", name: "Financial", icon: "icons/money.svg", page: "money.html",
    desc: "Trading bots and real estate deals: Tell and Flipside." },

  { id: "tell", name: "Tell", icon: "icons/tell.svg", section: "money", back: "money.html",
    desc: "X-rays top trading bots, then paper trades what works.",
    web: "https://harborapps.github.io/Tell/" },

  { id: "flipside", name: "Flipside", icon: "icons/flipside.svg", section: "money", back: "money.html",
    desc: "Free real estate deal analysis, no paywalls.",
    web: "https://flipside.harborapps.workers.dev/" },

  { id: "fun", name: "Fun & Creative", icon: "icons/fun.svg", page: "fun.html",
    desc: "Hidden messages, lottery picks, paint by numbers, metal art and more." },

  { id: "games", name: "Games", icon: "icons/games.svg", page: "games.html",
    desc: "Vegas deliveries, rally racing, hunting and a color puzzle." },

  { id: "lowkey", name: "Lowkey", icon: "icons/lowkey.svg", section: "fun", back: "fun.html",
    desc: "Hidden messages you can only read from the charging port.",
    web: "https://harborapps.github.io/Lowkey/" },

  { id: "luckynumbers", name: "Lucky Numbers", icon: "icons/lucky-numbers.png", section: "fun", back: "fun.html",
    desc: "Weekly picks for Powerball, Mega Millions and NY Lotto.",
    web: "https://harborapps.github.io/Lucky-Numbers/" },

  { id: "swatch", name: "Swatch", icon: "icons/swatch.svg", section: "fun", back: "fun.html",
    desc: "Turn any photo into paint by numbers, with mixing recipes.",
    web: "https://harborapps.github.io/Swatch/" },

  { id: "readtheroom", name: "ReadTheRoom", icon: "icons/readtheroom.svg", section: "fun", back: "fun.html",
    desc: "An honest read of any chat, plus what to say next.",
    web: "https://harborapps.github.io/ReadTheRoom/" },

  { id: "bodizen", name: "BodiZen", icon: "icons/bodizen.png",
    desc: "Strength, stretching and pain relief in one calm app.",
    about: "Exercises, body care and pain and tension relief in one calm app, with reminders to see a professional first when it matters.",
    web: "https://harborapps.github.io/BodiZen/",
    android: "https://github.com/harborapps/BodiZen/releases/latest/download/bodizen-arm64.apk" },

  { id: "weatherball", name: "Weather Ball", icon: "icons/weather-ball.svg", section: "fun", back: "fun.html",
    desc: "Shake your phone for a guess from 25 years of weather.",
    web: "https://harborapps.github.io/Weather-Ball/" },

  { id: "sculptures", name: "Geometric Sculptures", icon: "icons/sculptures.svg", section: "fun", back: "fun.html",
    desc: "Printable metal art templates: animals and a saguaro.",
    web: "sculptures/" },

  { id: "topshelf", name: "Top Shelf", icon: "icons/top-shelf.svg", section: "games", back: "games.html",
    desc: "Pour the colors apart. 120 levels and a shared leaderboard.",
    web: "https://iecpfvuw4qndx9nsft16a0j1.macaly.app/" },

  { id: "downwind", name: "Downwind", icon: "icons/downwind.svg", section: "games", back: "games.html",
    desc: "A 3D hunting game. Track 66 species across 12 places.",
    web: "downwind/" },

  { id: "dirtexotic", name: "Dirt Exotic Racing", icon: "icons/dirt-exotic-racing.svg", section: "games", back: "games.html",
    desc: "Race lifted supercars on gravel and snow, with a shared leaderboard.",
    web: "dirt-exotic-racing/" },

  { id: "sincityeats", name: "Sin City Eats", icon: "icons/sin-city-eats.svg", section: "games", back: "games.html",
    desc: "Deliver food, pull heists and pay off the mob in neon Vegas. Adults only.", tag: "18+",
    web: "sin-city-eats/" },

  { id: "lastdrop", name: "Last Drop", icon: "icons/last-drop.svg",
    desc: "Blood trail tracking and property maps for deer hunters.",
    about: "A free blood trail and hunting-property app for deer hunters: a Blood Cam that makes blood specks stand out, GPS tracking, stands, trails and a season log. No account, and everything stays on your phone.",
    android: "https://github.com/harborapps/Last-Drop/releases/latest/download/LastDrop.apk" },

  { id: "tech", name: "Tech Projects", icon: "icons/techprojects.svg", page: "tech.html",
    desc: "A phone 3D scanner and open source night vision." },

  { id: "telescan", name: "TeleScan", icon: "icons/telescan.svg", section: "tech", back: "tech.html",
    desc: "Turn photos from your phone into 3D models you can print.",
    about: "A free 3D scanner that needs only your phone's camera. Walk around an object and it builds the model on your phone. Set the size with a ruler or calipers, then export for 3D printing or CAD, or slice it right in the app.",
    android: "https://github.com/harborapps/TeleScan/releases/latest/download/TeleScan.apk" },

  { id: "nightvision", name: "Night Vision", icon: "icons/nightvision.svg", section: "tech",
    desc: "Open source thermal night vision goggles and binoculars.",
    link: "https://github.com/harborapps/OSTNV-1" },

  { id: "car", name: "Car Projects", icon: "icons/carprojects.svg", page: "car.html",
    desc: "A free car scanner, car phones and an AI car computer." },

  { id: "autopsy", name: "AutoPsy", icon: "icons/autopsy.svg", section: "car", back: "car.html",
    desc: "Free scanner: read and clear codes from every module.",
    about: "A free OBD-II scanner for any ELM327 adapter (Bluetooth, BLE or Wi-Fi). Reads and clears codes from every module that answers, plus live data, freeze frame and readiness. No ads, no paywalls, no accounts.",
    android: "https://github.com/harborapps/AutoPsy/releases/latest/download/AutoPsy.apk" },
];

/* Where a square should go, or "" for Coming soon. */
function appLink(a) {
  if (a.page) return a.page;
  if (a.android) return "app.html?id=" + encodeURIComponent(a.id);
  return a.web || a.link || "";
}
