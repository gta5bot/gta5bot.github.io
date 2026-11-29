/* Runs in <head> before first paint so a reload deep in the journey
   does not briefly show the first panel. */
(function () {
  try {
    var x = sessionStorage.getItem("stake-drop-journey-x");
    if (x) document.documentElement.style.setProperty("--journey-initial-x", x);
  } catch (error) {}
})();
