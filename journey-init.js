/* Runs in <head> before first paint so a reload deep in the journey
   does not briefly show the first panel. */
(function () {
  try {
    /* Only the home page restores its own scroll (the journey has its own state). */
    var isHome = /(^|\/)index\.html$|^\/$/.test(location.pathname);
    if (isHome && "scrollRestoration" in history) history.scrollRestoration = "manual";
    var x = sessionStorage.getItem("stake-drop-journey-x");
    if (x) document.documentElement.style.setProperty("--journey-initial-x", x);
  } catch (error) {}
})();
