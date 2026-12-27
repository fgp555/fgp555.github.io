(() => {
  const appId = new URLSearchParams(window.location.search).get("app");
  if (!appId) return;

  let apps;
  try {
    apps = JSON.parse(document.getElementById("pre-launch-apps").textContent);
  } catch {
    return;
  }

  const app = apps.find(item => item.slug === appId);
  if (!app) return;

  const title = document.getElementById("pre-launch-title");
  const highlight = document.createElement("span");
  highlight.textContent = app.name + ".";
  title.replaceChildren(document.createTextNode("Accede antes del lanzamiento de "), highlight);
  document.title = "Acceso anticipado a " + app.name + " | Frank GP";

  const contact = document.getElementById("pre-launch-contact");
  const address = contact.getAttribute("href").split("?")[0];
  contact.href = address + "?subject=" + encodeURIComponent("Solicitud de acceso anticipado a " + app.name);

  document.getElementById("pre-launch-instructions").textContent =
    "Envíame un correo indicando la cuenta de Google que usas en Play Store.";
})();
