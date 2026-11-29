/* Runs in <head> before first paint so a reload deep in the journey
   does not briefly show the first panel or the hero. */
(function () {
  try {
    /* Only the home page restores its own scroll (the journey has its own state). */
    var isHome = /(^|\/)index\.html$|^\/$/.test(location.pathname);
    if (isHome && "scrollRestoration" in history) history.scrollRestoration = "manual";
    var x = sessionStorage.getItem("stake-drop-journey-x");
    if (x) document.documentElement.style.setProperty("--journey-initial-x", x);
    var savedY = parseInt(sessionStorage.getItem("stake-drop-scroll-y"), 10);
    if (isHome && savedY > 0) {
      /* Keep the page blank until app.js has restored the scroll position. */
      document.documentElement.classList.add("is-restoring");
      setTimeout(function () {
        document.documentElement.classList.remove("is-restoring");
      }, 2000);
    }
  } catch (error) {}
})();
