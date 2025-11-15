// Cute Balloon Pop (tiny game)
const panel = document.createElement("div");
panel.id = "game-balloon";
panel.style.cssText = "width:100%;padding:10px;display:flex;flex-direction:column;gap:8px;";
panel.className = "card";
panel.innerHTML = `
  <div style="display:flex;justify-content:space-between;align-items:center;">
    <strong>🎈 Balloon Pop</strong>
    <span class="badge" id="bp-score">0</span>
  </div>
  <canvas id="bp-c" width="240" height="220" style="border-radius:12px;background:rgba(0,0,0,.04)"></canvas>
  <div style="display:flex;gap:8px;">
    <button class="btn" id="bp-start">Start / Stop</button>
    <button class="btn ghost" id="bp-clear">Reset</button>
  </div>
`;
document.body.appendChild(panel);

const cnv = document.getElementById("bp-c");
const ctx = cnv.getContext("2d");
let balloons = [];
let score = 0;
let running = false;
let lastSpawn = 0;

function spawn(){
  const x = 20 + Math.random() * (cnv.width-40);
  const r = 10 + Math.random()*14;
 const v = 0.25 + Math.random()*0.45;
  const hue = 300 + Math.random()*80; // purple/pink cute
  balloons.push({ x, y: cnv.height + r, r, v, hue });
}
function step(dt){
  ctx.clearRect(0,0,cnv.width,cnv.height);
  if (performance.now() - lastSpawn > 1100) { spawn(); lastSpawn = performance.now(); } 
  balloons.forEach(b => {
    b.y -= b.v * dt;
    // string
    ctx.strokeStyle = `hsla(${b.hue},40%,40%,.7)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x, b.y + b.r*1.8);
    ctx.stroke();
    // balloon
    const grad = ctx.createRadialGradient(b.x-3, b.y-3, b.r*0.2, b.x, b.y, b.r);
    grad.addColorStop(0, `hsla(${b.hue},80%,80%,1)`);
    grad.addColorStop(1, `hsla(${b.hue},70%,60%,1)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI*2);
    ctx.fill();
  });
  balloons = balloons.filter(b => b.y + b.r > -10);
}
let prev = 0, rafId = null;
function loop(ts){
  const dt = ts - (prev || ts);
  prev = ts;
  step(dt);
  if (running) rafId = requestAnimationFrame(loop);
}
cnv.addEventListener("click", (e) => {
  const rect = cnv.getBoundingClientRect();
  const x = e.clientX - rect.left, y = e.clientY - rect.top;
  for (let i = balloons.length-1; i>=0; i--){
    const b = balloons[i];
    const dx = x - b.x, dy = y - b.y;
    if (dx*dx + dy*dy <= b.r*b.r) {
      balloons.splice(i,1);
      score += 1;
      document.getElementById("bp-score").textContent = score;
      break;
    }
  }
});
document.getElementById("bp-start").addEventListener("click", () => {
  running = !running;
  if (running){ prev = 0; lastSpawn = 0; requestAnimationFrame(loop); }
  else { cancelAnimationFrame(rafId); }
});
document.getElementById("bp-clear").addEventListener("click", () => {
  balloons = []; score = 0; document.getElementById("bp-score").textContent = score; step(0);
});
step(0);
