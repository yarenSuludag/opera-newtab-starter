document.getElementById("openOptions").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});
document.getElementById("preview").addEventListener("click", () => {
  const url = chrome.runtime.getURL("newtab.html");
  chrome.tabs.create({ url });
});