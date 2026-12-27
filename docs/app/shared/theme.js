(() => {
  const button = document.querySelector("[data-theme-toggle]");
  const systemTheme = window.matchMedia("(prefers-color-scheme: light)");

  function applyTheme(theme, save) {
    document.documentElement.dataset.theme = theme;
    if (button) button.setAttribute("aria-pressed", String(theme === "dark"));
    if (save) {
      try { localStorage.setItem("theme", theme); } catch {}
    }
  }

  if (button) {
    button.addEventListener("click", () => {
      applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light", true);
    });
  }
  systemTheme.addEventListener("change", event => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") return;
    } catch { return; }
    applyTheme(event.matches ? "light" : "dark", false);
  });
  applyTheme(document.documentElement.dataset.theme || "dark", false);
})();
