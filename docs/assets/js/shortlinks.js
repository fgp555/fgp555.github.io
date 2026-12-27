// Alias cortos disponibles en frankgp.com/<alias>.

const SHORTLINKS = {
  github: "https://github.com/fgp555",
  linkedin: "https://linkedin.com/in/franklingp",
  "img-viewer": "/app/windows/img-viewer/",
  "pdf-reader": "/app/windows/pdf-reader/",
  "video-player": "/app/windows/video-player/",
  "db-admin": "/app/windows/db-admin/",
  "app-publisher": "/app/dev/app-publisher/",
  "app-ops": "/app/dev/app-ops/",
  "password-manager": "/app/password-manager/",
  "fibra-detector": "/app/fibra-detector",
};

if (document.getElementById("checking") && document.getElementById("notFoundContent")) {
  const alias = window.location.pathname.replace(/^\/+|\/+$/g, "");
  const destination = Object.hasOwn(SHORTLINKS, alias) ? SHORTLINKS[alias] : null;

  if (destination) {
    window.location.replace(destination);
  } else {
    document.getElementById("checking").classList.add("hidden");
    document.getElementById("notFoundContent").classList.remove("hidden");
  }
}
