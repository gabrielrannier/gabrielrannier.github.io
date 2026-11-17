(function () {
  var stored = localStorage.getItem("prescritor-theme");
  var preference = stored === "light" || stored === "dark" || stored === "system" ? stored : "system";
  var resolved = preference === "system"
    ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : preference;
  document.documentElement.dataset.themePreference = preference;
  document.documentElement.dataset.theme = resolved;
})();
