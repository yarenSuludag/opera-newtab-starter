// widgets/quotes.js
(function(){
  const el = document.createElement("div");
  el.id = "quote-overlay";
  el.innerHTML = `<div id="quote-bubble">—</div>`;
  document.body.appendChild(el);

  const bubble = el.querySelector("#quote-bubble");

  async function getQuotes(){
    const { quotes = [] } = await chrome.storage.local.get(["quotes"]);
    return quotes;
  }

  function setText(t){
    bubble.classList.add("fadeout");
    setTimeout(()=>{
      bubble.textContent = t || "";
      bubble.classList.remove("fadeout");
      bubble.classList.add("fadein");
      setTimeout(()=> bubble.classList.remove("fadein"), 400);
    }, 250);
  }

  let quotesCache = [];
  getQuotes().then(q=> quotesCache = q);

  // On bg change, pick matching quote line
  window.addEventListener("bg-changed", (e)=>{
    const idx = e.detail?.index ?? 0;
    if (!quotesCache || quotesCache.length === 0) return;
    const q = quotesCache[idx % quotesCache.length];
    setText(q);
  });

  // If there is already a bg index (first load with images), show initial
  setTimeout(()=>{
    if (quotesCache.length && window.__BG_INDEX__ >= 0){
      setText(quotesCache[window.__BG_INDEX__ % quotesCache.length]);
    }
  }, 300);
})();
