const defaults = {
  images: [],
  intervalSec: 20,
  clock24: true,
  links: ["https://opera.com","https://chat.openai.com","https://github.com"],
  theme: "lofi",
  city: "",
  units: "metric",
  quotes: [] // NEW: quotes support
};

async function load() {
  const data = await chrome.storage.local.get(Object.keys(defaults));
  const s = { ...defaults, ...data };
  document.getElementById("images").value = (s.images || []).join("\n");
  document.getElementById("interval").value = s.intervalSec || 20;
  document.getElementById("links").value = (s.links || []).join(", ");
  document.getElementById("theme").value = s.theme || "lofi";
  document.getElementById("city").value = s.city || "";
  document.getElementById("units").value = s.units || "metric";
  const q = document.getElementById("quotes");
  if (q) q.value = (s.quotes || []).join("\n");
}

async function save() {
  const images = document.getElementById("images").value.split("\n").map(x=>x.trim()).filter(Boolean);
  const intervalSec = Math.max(5, Math.min(600, parseInt(document.getElementById("interval").value||"20",10)));
  const links = document.getElementById("links").value.split(",").map(x=>x.trim()).filter(Boolean);
  const theme = document.getElementById("theme").value;
  const city = document.getElementById("city").value.trim();
  const units = document.getElementById("units").value;
  const q = document.getElementById("quotes");
  const quotes = q ? q.value.split("\n").map(x=>x.trim()).filter(Boolean) : [];
  await chrome.storage.local.set({ images, intervalSec, links, theme, city, units, quotes });
  const st = document.getElementById("status");
  st.textContent = "Saved ✅";
  setTimeout(()=> st.textContent="", 1500);
}

document.getElementById("save").addEventListener("click", save);
load();
