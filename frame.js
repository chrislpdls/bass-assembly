// A meta CSP can not forbid framing (frame-ancestors) and Pages sends no headers: stay blank inside another site's frame.
// Loaded in the head of every page, before the first paint.
if (window.top !== window.self) document.documentElement.style.display = "none";
