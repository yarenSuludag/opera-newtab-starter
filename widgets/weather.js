const box = document.createElement("div");
box.className = "weather-box";
box.innerHTML = `
  <div class="weather-row">
    <span id="w-city">—</span>
    <span id="w-temp">--°</span>
    <span id="w-emoji">☁</span>
  </div>
`;
document.body.appendChild(box);

const emojiMap = (code) => {
  if ([0].includes(code)) return "☀";
  if ([1,2,3].includes(code)) return "⛅";
  if ([45,48].includes(code)) return "🌫";
  if ([51,53,55,56,57].includes(code)) return "🌦";
  if ([61,63,65,66,67,80,81,82].includes(code)) return "🌧";
  if ([71,73,75,77,85,86].includes(code)) return "❄";
  if ([95,96,99].includes(code)) return "⛈";
  return "☁";
};

async function loadSettings(){
  return await chrome.storage.local.get(["city","units"]);
}
async function fetchWeather(city, units){
  const g = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
  const gj = await g.json();
  if (!gj || !gj.results || !gj.results.length) throw new Error("City not found");
  const { latitude: lat, longitude: lon, name, country_code } = gj.results[0];

  const isMetric = (units || "metric") === "metric";
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&temperature_unit=${isMetric?"celsius":"fahrenheit"}`;
  const r = await fetch(url);
  const j = await r.json();
  const cur = j.current_weather;

  return {
    cityLabel: `${name}${country_code ? " " + country_code : ""}`,
    temp: Math.round(cur.temperature),
    emoji: emojiMap(cur.weathercode),
    unitSymbol: isMetric ? "°C" : "°F"
  };
}
async function render(){
  const s = await loadSettings();
  const city = (s.city || "").trim();
  const units = s.units || "metric";
  const cityEl = document.getElementById("w-city");
  const tempEl = document.getElementById("w-temp");
  const emoEl  = document.getElementById("w-emoji");

  if (!city) {
    cityEl.textContent = "No city";
    tempEl.textContent = "--°";
    emoEl.textContent = "☁";
    return;
  }
  cityEl.textContent = "Loading…";
  try {
    const w = await fetchWeather(city, units);
    cityEl.textContent = w.cityLabel;
    tempEl.textContent = `${w.temp}${w.unitSymbol}`;
    emoEl.textContent = w.emoji;
  } catch (e) {
    cityEl.textContent = "Not found";
    tempEl.textContent = "--°";
    emoEl.textContent = "⚠";
  }
}
render();
setInterval(render, 15 * 60 * 1000);
