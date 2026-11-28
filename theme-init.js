/* Applied in <head> before CSS so the saved theme does not flash. */
(function () {
  try {
    var saved = localStorage.getItem("stake-drop-site-theme");
    if (saved === "light" || (!saved && matchMedia("(prefers-color-scheme: light)").matches)) {
      document.documentElement.classList.add("light");
    }
  } catch (error) {}
})();
