// Runs in the head, before the first paint: an external file because the CSP blocks inline scripts.
// ABS is the default; app.js runs the switch. #0a0a0b = --bg of VOID#000.
(function () {
  var t = null;
  try { t = localStorage.getItem("bassassembly-theme"); } catch (e) {}
  if (t !== "void") return;
  document.documentElement.setAttribute("data-theme", "void");
  var m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", "#0a0a0b");
})();
