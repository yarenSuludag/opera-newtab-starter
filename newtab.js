// Settings loaded on new tab
const defaults = {
  images: [
    // 🌿 Ghibli-style (1-10)
    "https://images.unsplash.com/photo-1606112219348-204d7d8b94ee?auto=format&w=1600&q=80", // Spirited forest
    "https://images.unsplash.com/photo-1617196035339-88281b3c6a8a?auto=format&w=1600&q=80", // Sky town
    "https://images.unsplash.com/photo-1603786981751-cfba29b3c46e?auto=format&w=1600&q=80", // Train seaside
    "https://images.unsplash.com/photo-1603388074055-10f61b94f6f0?auto=format&w=1600&q=80", // Lake sunset
    "https://images.unsplash.com/photo-1602526218034-52e6ec0ef91f?auto=format&w=1600&q=80", // Floating island
    "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&w=1600&q=80", // Cloud sky
    "https://images.unsplash.com/photo-1621605814766-2bafc455f9e3?auto=format&w=1600&q=80", // Cottage garden
    "https://images.unsplash.com/photo-1602526218178-489ffb02b6f8?auto=format&w=1600&q=80", // River bridge
    "https://images.unsplash.com/photo-1613056703087-d21d664b1e52?auto=format&w=1600&q=80", // Totoro woods
    "https://images.unsplash.com/photo-1612197526254-b1e9b7e20542?auto=format&w=1600&q=80", // Star meadow

    // ⚔️ Anime series (11-20)
    "https://images.unsplash.com/photo-1606741962177-1c7f8d2c9f9c?auto=format&w=1600&q=80", // Titan wall
    "https://images.unsplash.com/photo-1606111746050-8d2b7df42b81?auto=format&w=1600&q=80", // Sword duel
    "https://images.unsplash.com/photo-1605719125313-7ad7bda4d7de?auto=format&w=1600&q=80", // Samurai dusk
    "https://images.unsplash.com/photo-1606761568499-a7e7b8ebd0f5?auto=format&w=1600&q=80", // Neon city
    "https://images.unsplash.com/photo-1606112219909-68fdd9e6ca8b?auto=format&w=1600&q=80", // Fire & smoke
    "https://images.unsplash.com/photo-1603388076517-59fcdbef50fa?auto=format&w=1600&q=80", // Blade
    "https://images.unsplash.com/photo-1621605814873-d5f3e593de1c?auto=format&w=1600&q=80", // Sky fight
    "https://images.unsplash.com/photo-1602526217924-9a7bb8ed7ed4?auto=format&w=1600&q=80", // Red moon
    "https://images.unsplash.com/photo-1603388075838-2a7a295d5e67?auto=format&w=1600&q=80", // Ice valley
    "https://images.unsplash.com/photo-1603388076214-30dcfa176a3e?auto=format&w=1600&q=80", // Field war

    // 🪄 Pixar / Disney-style (21-30)
    "https://images.unsplash.com/photo-1581338834647-b0fb4074d1b0?auto=format&w=1600&q=80", // Balloons
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&w=1600&q=80", // Ocean island
    "https://images.unsplash.com/photo-1582719478187-75b6d25eaa4e?auto=format&w=1600&q=80", // Castle
    "https://images.unsplash.com/photo-1582719478307-85007e4c9aa3?auto=format&w=1600&q=80", // Stars & lanterns
    "https://images.unsplash.com/photo-1582719478268-f48e68f6f3e2?auto=format&w=1600&q=80", // Sky balloon
    "https://images.unsplash.com/photo-1582719478291-06c4366bdf4a?auto=format&w=1600&q=80", // Mountain lake
    "https://images.unsplash.com/photo-1582719478283-c0f9a4d3ee30?auto=format&w=1600&q=80", // Coral reef
    "https://images.unsplash.com/photo-1582719478279-c4e0f5e18a63?auto=format&w=1600&q=80", // City night
    "https://images.unsplash.com/photo-1582719478290-1a23bba3b47f?auto=format&w=1600&q=80", // Fireworks
    "https://images.unsplash.com/photo-1582719478262-9bb6d57d7c2d?auto=format&w=1600&q=80"  // Sunrise sky
  ],
  quotes: [
    // Ghibli
    "No matter how far apart we are, we'll always share the same sky.",
    "Once you've met someone, you never really forget them.",
    "A heart’s a heavy burden.",
    "The wind is rising. We must try to live.",
    "We each need to find our own inspiration.",
    "Life is suffering. It is hard.",
    "Ponyo loves Sosuke!",
    "Work hard enough, dreams come true.",
    "Trees and people used to be good friends.",
    "Our fate lives within us.",
    // Anime
    "If you win, you live. If you lose, you die.",
    "Set your heart ablaze.",
    "I am justice.",
    "Go beyond! Plus Ultra!",
    "An apology is a promise to change.",
    "Only those ready to die should kill.",
    "You have no enemies.",
    "El Psy Kongroo.",
    "Fly!",
    "Surpass your limits!",
    // Pixar / Disney
    "To infinity and beyond!",
    "Just keep swimming.",
    "Adventure is out there!",
    "Anyone can cook.",
    "Let it go.",
    "Remember me.",
    "The ocean chose me.",
    "Hakuna Matata.",
    "Our fate lives within us.",
    "Best. Day. Ever!"
  ],
  intervalSec: 20,
  clock24: true,
  links: ["https://opera.com", "https://chat.openai.com", "https://github.com"],
  theme: "lofi",
  city: "",
  units: "metric"
};

let state = { ...defaults };
let __BG_INDEX__ = -1; // for quotes sync

async function loadSettings() {
  const data = await chrome.storage.local.get(Object.keys(defaults));
  state = { ...defaults, ...data };
}

function applyTheme() {
  const t = (state.theme || "lofi").toLowerCase();
  document.body.classList.remove("theme-lofi","theme-sunset","theme-vaporwave");
  document.body.classList.add(`theme-${t}`);
}

function setBg(url, idx) {
  const bg = document.getElementById("bg");
  if (!url) { bg.style.backgroundImage = ""; return; }
  const img = new Image();
  img.onload = () => {
    bg.classList.add("fade");
    setTimeout(() => {
      bg.style.backgroundImage = `url("${url}")`;
      bg.classList.remove("fade");
      __BG_INDEX__ = idx;
      window.dispatchEvent(new CustomEvent("bg-changed", { detail: { index: idx, url } }));
    }, 400);
  };
  img.onerror = () => console.warn("Image failed:", url);
  img.src = url;
}

function startSlideshow() {
  const arr = (state.images || []).filter(Boolean);
  if (arr.length === 0) return;
  let i = Math.floor(Math.random() * arr.length);
  setBg(arr[i], i);
  setInterval(() => {
    i = (i + 1) % arr.length;
    setBg(arr[i], i);
  }, (state.intervalSec || 20) * 1000);
}

function tickClock() {
  const el = document.getElementById("clock");
  const d = new Date();
  let h = d.getHours(), m = d.getMinutes();
  const hh = String(h).padStart(2,'0');
  const mm = String(m).padStart(2,'0');
  el.textContent = state.clock24 ? `${hh}:${mm}` : `${((h+11)%12+1)}:${mm}`;
}

function renderLinks() {
  const box = document.getElementById("links");
  box.innerHTML = "";
  (state.links || []).slice(0,12).forEach(u => {
    if (!u) return;
    const a = document.createElement("a");
    a.href = u.startsWith("http") ? u : `https://${u}`;
    a.textContent = new URL(a.href).hostname.replace("www.", "");
    a.target = "_blank";
    box.appendChild(a);
  });
}

async function init() {
  await loadSettings();
  applyTheme();
  renderLinks();
  tickClock();
  setInterval(tickClock, 20_000);
  startSlideshow();

  if (!document.querySelector(".bg-overlay")) {
    const o = document.createElement("div");
    o.className = "bg-overlay";
    document.body.appendChild(o);
  }

  const form = document.getElementById("search");
  const input = document.getElementById("q");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return;
    const isUrl = /^[a-z]+:\/\/|^[\w-]+\.[\w.-]+/.test(v);
    const url = isUrl ? (v.startsWith("http") ? v : "https://" + v)
                      : "https://www.google.com/search?q=" + encodeURIComponent(v);
    window.location.href = url;
  });
}
init();
const catalogs = {
  ghibli: GHIBLI_FILMS,
  anime: ANIME_SERIES,
  western: WESTERN_ANIM
};
// loadSettings() sonrası:
const key = (state.catalogKey || "ghibli");
useCatalog(catalogs[key] || GHIBLI_FILMS);
