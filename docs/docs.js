/* User guide: zoom the pages, like a PDF viewer.
   100% fits the pages to the window. The page you are reading stays in view. */
(function () {
  "use strict";
  var STEPS = [0.5, 0.67, 0.75, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3];
  var FIT = STEPS.indexOf(1);
  var i = FIT;
  var root = document.documentElement;
  var main = document.querySelector("main");
  var bar = document.querySelector(".bar");
  var out = document.getElementById("zout");
  var fit = document.getElementById("zfit");
  var inn = document.getElementById("zin");
  var val = document.getElementById("zval");
  var live = document.getElementById("zlive");
  var group = bar ? bar.querySelector(".zoom") : null;
  if (!main || !bar || !out || !fit || !inn || !val || !live || !group) return;

  // Top of the reading area: under the bar while it is on screen.
  function edge() { return Math.max(0, bar.getBoundingClientRect().bottom); }
  // The page at the top of the reading area, and how far down it we are.
  function reading() {
    var top = edge(), pages = main.querySelectorAll("section");
    for (var k = 0; k < pages.length; k++) {
      var r = pages[k].getBoundingClientRect();
      // Inside the page: a fraction of it. Below the edge: the gap in pixels.
      if (r.bottom > top) return r.top < top ? { el: pages[k], at: (top - r.top) / r.height, gap: 0 } : { el: pages[k], at: 0, gap: r.top - top };
    }
    return null;
  }

  function zoom(n, still) {
    var keep = still ? null : reading();
    i = Math.max(0, Math.min(STEPS.length - 1, n));
    root.style.setProperty("--z", STEPS[i]);
    val.textContent = Math.round(STEPS[i] * 100) + "%";
    if (!still) live.textContent = "Zoom " + val.textContent;
    // A key that becomes disabled keeps the focus in the bar.
    var off = document.activeElement;
    out.disabled = i === 0;
    inn.disabled = i === STEPS.length - 1;
    if (off && off.disabled) fit.focus();
    if (keep) {
      var r = keep.el.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + r.top + keep.at * r.height - keep.gap - edge(), behavior: "instant" });
    }
    // Wider than the window: the page scrolls sideways, start in the middle.
    if (!still) window.scrollTo({ left: (document.documentElement.scrollWidth - window.innerWidth) / 2, behavior: "instant" });
  }

  out.addEventListener("click", function () { zoom(i - 1); });
  inn.addEventListener("click", function () { zoom(i + 1); });
  fit.addEventListener("click", function () { zoom(FIT); });

  // Keys + - 0, only while a zoom key has the focus. Cmd/Ctrl + and - stay the browser zoom.
  group.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "+" || e.key === "=") zoom(i + 1);
    else if (e.key === "-" || e.key === "_") zoom(i - 1);
    else if (e.key === "0") zoom(FIT);
    else return;
    e.preventDefault();
  });

  group.hidden = false;
  zoom(FIT, true); // at load: no scroll, a #link keeps its place
})();
