// widgets/stopwatch.js
(function(){
  // If already mounted, skip
  if (document.getElementById("stopwatch")) return;

  const box = document.createElement("div");
  box.id = "stopwatch";
  box.className = "card";
  box.style.padding = "12px";
  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <strong>⏱️ Stopwatch</strong>
      <span class="badge" id="sw-status">Ready</span>
    </div>
    <div id="sw-time" style="font-size:28px;font-weight:700;letter-spacing:1px;margin-bottom:8px;">00:00.0</div>
    <div style="display:flex;gap:8px;margin-bottom:8px;">
      <button class="btn" id="sw-start">Start / Pause</button>
      <button class="btn alt" id="sw-lap">Lap</button>
      <button class="btn ghost" id="sw-reset">Reset</button>
    </div>
    <ul id="sw-laps" style="list-style:none;margin:0;padding:0;max-height:140px;overflow:auto;"></ul>
  `;
  document.body.appendChild(box);

  let startAt = 0, elapsed = 0, timer = null, laps = [];

  function fmt(ms){
    const total = Math.floor(ms/100);
    const t = Math.floor(total/10);
    const h = Math.floor(t/3600);
    const m = Math.floor((t%3600)/60);
    const s = t%60;
    const ds = total%10;
    const HH = h ? String(h).padStart(2,'0')+":" : "";
    return `${HH}${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${ds}`;
  }
  function render(){
    document.getElementById("sw-time").textContent = fmt(elapsed + (timer? (Date.now()-startAt):0));
  }
  function setStatus(t){ document.getElementById("sw-status").textContent = t; }
  function renderLaps(){
    const ul = document.getElementById("sw-laps");
    ul.innerHTML = "";
    laps.forEach((ms, i) => {
      const li = document.createElement("li");
      li.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:6px 8px;border-radius:10px;background:rgba(0,0,0,.06);margin-bottom:4px;";
      li.innerHTML = `<span>Lap ${i+1}</span><strong>${fmt(ms)}</strong>`;
      ul.appendChild(li);
    });
  }
  async function persist(){ await chrome.storage.local.set({ sw_state: { startAt, elapsed, running: !!timer, laps }}); }
  async function load(){
    const { sw_state } = await chrome.storage.local.get(["sw_state"]);
    if (sw_state){
      startAt = sw_state.startAt || 0;
      elapsed = sw_state.elapsed || 0;
      laps = sw_state.laps || [];
      if (sw_state.running){
        startAt = Date.now();
        timer = setInterval(render, 100);
        setStatus("Running");
      }
      render(); renderLaps();
    } else { render(); }
  }
  load();

  document.getElementById("sw-start").addEventListener("click", async () => {
    if (!timer){
      startAt = Date.now();
      timer = setInterval(render, 100);
      setStatus("Running");
    } else {
      elapsed += Date.now() - startAt;
      clearInterval(timer); timer = null;
      setStatus("Paused");
    }
    await persist();
  });
  document.getElementById("sw-lap").addEventListener("click", async () => {
    const nowElapsed = elapsed + (timer? (Date.now()-startAt):0);
    laps.unshift(nowElapsed);
    renderLaps();
    await persist();
  });
  document.getElementById("sw-reset").addEventListener("click", async () => {
    startAt = 0; elapsed = 0; laps = [];
    if (timer){ clearInterval(timer); timer = null; }
    render(); renderLaps(); setStatus("Ready");
    await persist();
  });

  // Signal for dock
  window.__STOPWATCH_READY__ = true;
  window.dispatchEvent(new Event("stopwatch-ready"));
})();
