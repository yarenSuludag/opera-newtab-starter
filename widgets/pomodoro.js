// widgets/pomodoro.js
(function(){
  const host = document.createElement("div");
  host.id = "pomodoro";
  host.className = "card";
  host.style.padding = "12px";
  host.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <strong>🍅 Pomodoro</strong>
      <span class="badge" id="pd-status">Focus</span>
    </div>
    <div id="pd-time" style="font-size:32px;font-weight:800;letter-spacing:1px;margin-bottom:8px;">25:00</div>
    <div style="display:flex;gap:8px;margin-bottom:8px;">
      <button class="btn" id="pd-start">Start / Pause</button>
      <button class="btn ghost" id="pd-reset">Reset</button>
    </div>
    <div style="display:flex;gap:8px;align-items:center;">
      <label class="badge">Focus</label><input id="pd-focus" type="number" min="5" max="90" value="25" style="width:70px;">
      <label class="badge">Break</label><input id="pd-break" type="number" min="3" max="30" value="5" style="width:70px;">
      <button class="btn alt" id="pd-apply">Apply</button>
    </div>
  `;
  document.body.appendChild(host);

  // varsayılanlar
  let state = {
    mode: "focus", // "focus" | "break"
    focusMin: 25,
    breakMin: 5,
    remainSec: 25*60,
    running: false,
    startedAt: 0 // epoch ms when running
  };
  let tickId = null;

  function fmt(sec){
    const m = Math.floor(sec/60), s = sec%60;
    return `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  }
  function render(){
    document.getElementById("pd-time").textContent = fmt(state.remainSec);
    document.getElementById("pd-status").textContent = state.mode === "focus" ? "Focus" : "Break";
  }
  async function persist(){
    await chrome.storage.local.set({ pomodoro_state: state });
  }
  async function load(){
    const x = await chrome.storage.local.get(["pomodoro_state"]);
    if (x.pomodoro_state){
      state = { ...state, ...x.pomodoro_state };
      // resume hesapla
      if (state.running && state.startedAt){
        const passed = Math.floor((Date.now() - state.startedAt)/1000);
        state.remainSec = Math.max(0, state.remainSec - passed);
      }
    }
    document.getElementById("pd-focus").value = state.focusMin;
    document.getElementById("pd-break").value = state.breakMin;
    render();
    if (state.running) startTick();
  }
  function startTick(){
    stopTick();
    state.startedAt = Date.now();
    tickId = setInterval(()=>{
      state.remainSec = Math.max(0, state.remainSec - 1);
      if (state.remainSec === 0){
        // mod değiştir
        if (state.mode === "focus"){
          state.mode = "break";
          state.remainSec = state.breakMin * 60;
        } else {
          state.mode = "focus";
          state.remainSec = state.focusMin * 60;
        }
      }
      render();
      persist();
    }, 1000);
  }
  function stopTick(){
    if (tickId){ clearInterval(tickId); tickId = null; }
  }

  // butonlar
  document.getElementById("pd-start").addEventListener("click", async ()=>{
    state.running = !state.running;
    if (state.running) startTick(); else stopTick();
    await persist();
  });
  document.getElementById("pd-reset").addEventListener("click", async ()=>{
    state.running = false; stopTick();
    state.mode = "focus"; state.remainSec = state.focusMin*60;
    await persist(); render();
  });
  document.getElementById("pd-apply").addEventListener("click", async ()=>{
    const f = Math.max(5, Math.min(90, parseInt(document.getElementById("pd-focus").value||"25",10)));
    const b = Math.max(3, Math.min(30, parseInt(document.getElementById("pd-break").value||"5",10)));
    const wasRunning = state.running;
    state.focusMin = f; state.breakMin = b;
    state.mode = "focus"; state.remainSec = f*60; state.running = false; stopTick();
    await persist(); render();
    if (wasRunning){ state.running = true; startTick(); await persist(); }
  });

  // Dock varsa Pomodoro sekmesine taşın (dock.js ile uyum)
  const target = document.getElementById("tab-pomodoro");
  if (target){ target.appendChild(host); host.style.position="static"; host.style.width="100%"; }

  load();
})();

