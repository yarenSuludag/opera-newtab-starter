// widgets/dock.js
(function(){
  const dock = document.createElement("div");
  dock.id = "widget-dock";
  dock.innerHTML = `
    <div class="dock-card">
      <div class="dock-tabs">
        <button data-tab="todo" class="active">To-Do</button>
        <button data-tab="stopwatch">Stopwatch</button>
        <button data-tab="pomodoro">Pomodoro</button>
        <button data-tab="balloon">Balloon</button>
      </div>
      <div class="dock-content">
        <section id="tab-todo"></section>
        <section id="tab-stopwatch" hidden></section>
        <section id="tab-pomodoro" hidden></section>
        <section id="tab-balloon" hidden></section>
      </div>
    </div>
  `;
  document.body.appendChild(dock);

  function activate(name){
    document.querySelectorAll(".dock-tabs button").forEach(b=>{
      b.classList.toggle("active", b.dataset.tab===name);
    });
    document.querySelectorAll(".dock-content > section").forEach(s=>{
      s.hidden = (s.id !== `tab-${name}`);
    });
  }
  document.querySelectorAll(".dock-tabs button").forEach(btn=>{
    btn.addEventListener("click", ()=> activate(btn.dataset.tab));
  });

  function adoptPanel(sel, targetId){
    const el = document.querySelector(sel);
    const target = document.getElementById(targetId);
    if (el && target){
      el.style.position = "static";
      el.style.right = el.style.left = el.style.bottom = "";
      el.style.width = "100%";
      el.style.height = "auto";
      el.style.margin = "0";
      el.style.padding = el.style.padding || "10px";
      el.style.boxSizing = "border-box";
      target.appendChild(el);
      return true;
    }
    return false;
  }

  const needed = [
    ["#todo-box","tab-todo"],
    ["#stopwatch","tab-stopwatch"],
    ["#pomodoro","tab-pomodoro"],
    ["#game-balloon","tab-balloon"]
  ];

  function tryAdoptAll(){
    let left = 0;
    for (const [sel,tgt] of needed){
      const already = document.querySelector(`#${tgt} ${sel}`);
      const ok = already || adoptPanel(sel, tgt);
      if (!ok) left++;
    }
    return left === 0;
  }

  function startAdoptLoop(){
    const start = Date.now();
    const id = setInterval(()=>{
      const done = tryAdoptAll();
      if (done || Date.now() - start > 5000) clearInterval(id);
    }, 400);
  }

  // Also react to "ready" events
  ["stopwatch-ready","pomodoro-ready"].forEach(evt=>{
    window.addEventListener(evt, ()=> { tryAdoptAll(); }, { once:false });
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startAdoptLoop);
  } else {
    startAdoptLoop();
  }

  activate("todo");
})();
