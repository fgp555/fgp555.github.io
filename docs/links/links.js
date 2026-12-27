(() => {
  const list = document.getElementById("links-list");
  const hiddenAliases = new Set(["fibra-detector"]);
  const labels = {
    github: "GitHub",
    linkedin: "LinkedIn",
    "img-viewer": "IMG Viewer",
    "pdf-reader": "PDF Reader",
    "video-player": "VideoPlayer",
    "db-admin": "DBAdmin",
    "app-publisher": "App Publisher",
    "app-ops": "App Ops",
    "password-manager": "Password Manager"
  };
  const entries = Object.keys(SHORTLINKS).filter(alias => !hiddenAliases.has(alias));

  for (const alias of entries) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const name = document.createElement("span");
    const address = document.createElement("span");
    const arrow = document.createElement("span");

    link.className = "shortlink";
    link.href = "/" + alias;
    name.className = "shortlink-name";
    name.textContent = labels[alias] || alias.replace(/-/g, " ");
    address.className = "shortlink-address";
    address.textContent = window.location.host + "/" + alias;
    arrow.className = "shortlink-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    link.append(name, address, arrow);
    item.append(link);
    list.append(item);
  }

  document.getElementById("links-empty").hidden = entries.length > 0;
})();
