// Robust Lo-Fi Player (AudioContext unlock + multi-source fallback)
const player = document.createElement("div");
player.id = "lofi-player";
player.innerHTML = `
  <audio id="lofi-audio" loop preload="none" crossorigin="anonymous"></audio>
  <button id="lofi-btn" title="Play/Pause">▶</button>
`;
document.body.appendChild(player);

const audio = player.querySelector("#lofi-audio");
const btn = player.querySelector("#lofi-btn");
audio.volume = 0.6;

// 3 farklı kaynak: (1) Pixabay (küçük lofi) (2) FMA (Lobo Loco) (3) SoundHelix (örnek)
const sources = [
  "https://cdn.pixabay.com/download/audio/2022/03/15/audio_79f1a8b4a4.mp3?filename=lofi-study-112191.mp3",
  "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/no_curator/Lobo_Loco/Adventure/Lobo_Loco_-_03_-_Early_Summer_Breeze_ID_872.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
];
let srcIndex = 0;

function setSource(i) {
  audio.src = sources[i];
  console.log("[lofi] source ->", sources[i]);
}
setSource(srcIndex);

function setIcon(){ btn.textContent = audio.paused ? "▶" : "⏸"; }

// Bazı tarayıcılarda AudioContext resume zorunlu olabilir:
let ac;
async function ensureAudioContextUnlocked() {
  try {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") {
      await ac.resume();
      console.log("[lofi] AudioContext resumed");
    }
  } catch(err) {
    console.warn("[lofi] AudioContext error:", err);
  }
}

// Kaynak hata verirse sıradakine geç
audio.addEventListener("error", () => {
  console.warn("[lofi] audio error, trying next source");
  srcIndex = (srcIndex + 1) % sources.length;
  setSource(srcIndex);
  // otomatik tekrar denemeyi user gesture ile yaparız
});

// Play/Pause
btn.addEventListener("click", async () => {
  try {
    await ensureAudioContextUnlocked();
    if (audio.paused) {
      await audio.play();
    } else {
      audio.pause();
    }
    setIcon();
  } catch (e) {
    console.warn("[lofi] play error:", e?.name || e, e);
    showUnlockChip();
  }
});

// Sayfadaki ilk tıklamada kilidi açmayı dene
let triedUnlock = false;
window.addEventListener("pointerdown", async () => {
  if (triedUnlock) return; triedUnlock = true;
  try {
    await ensureAudioContextUnlocked();
    // sessizce preload için kısa play/pause denemesi
    await audio.play();
    await new Promise(r => setTimeout(r, 50));
    audio.pause();
    setIcon();
    console.log("[lofi] pre-unlock ok");
  } catch {
    // chip ile yönlendireceğiz
  }
}, { once: true });

// Küçük “Sesi etkinleştir” çipi
function showUnlockChip(){
  if (document.getElementById("audio-unlock")) return;
  const chip = document.createElement("button");
  chip.id = "audio-unlock";
  chip.textContent = "🔊 Sesi etkinleştir";
  Object.assign(chip.style, {
    position:"fixed", bottom:"84px", left:"20px", zIndex: "10000",
    padding:"8px 10px", border:"0", borderRadius:"12px",
    background:"rgba(0,0,0,0.6)", color:"#fff", cursor:"pointer", fontSize:"13px",
    boxShadow:"0 4px 18px rgba(0,0,0,0.5)"
  });
  chip.addEventListener("click", async () => {
    try {
      await ensureAudioContextUnlocked();
      await audio.play();
      chip.remove();
      setIcon();
    } catch(e){
      console.warn("[lofi] unlock failed:", e);
    }
  });
  document.body.appendChild(chip);
}

// focus değişince ikon eşitlensin
window.addEventListener("focus", setIcon);
