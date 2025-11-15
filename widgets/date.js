(function(){
  const el = document.getElementById("date-box");
  function fmtDate(d){
    const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return `${days[d.getDay()]} • ${d.getDate()} ${months[d.getMonth()]}`;
  }
  function tickDate(){ el.textContent = fmtDate(new Date()); }
  tickDate(); setInterval(tickDate, 60_000);
})();
