(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  const label = document.getElementById("themeLabel");
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function applyTheme(mode, persist) {
    const isNight = mode === "night";
    root.setAttribute("data-theme", isNight ? "night" : "day");
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(isNight));
      toggle.setAttribute("aria-label", isNight ? "Switch to Day Study mode" : "Switch to Night Study mode");
    }
    if (icon) icon.textContent = isNight ? "☀" : "☾";
    if (label) label.textContent = isNight ? "Day Study" : "Night Study";
    if (metaTheme) metaTheme.setAttribute("content", isNight ? "#101923" : "#f3f1eb");
    if (persist) {
      try { localStorage.setItem("jpn-rl-theme", isNight ? "night" : "day"); } catch (_) {}
    }
  }

  let initial = "day";
  try { if (localStorage.getItem("jpn-rl-theme") === "night") initial = "night"; } catch (_) {}
  applyTheme(initial, false);

  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "night" ? "day" : "night", true);
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}());
