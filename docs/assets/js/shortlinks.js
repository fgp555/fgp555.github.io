// Alias cortos disponibles en frankgp.com/<alias>.
const SHORTLINKS = {
  github: "https://github.com/fgp555",
  linkedin: "https://linkedin.com/in/franklingp",
};

const alias = window.location.pathname.replace(/^\/+|\/+$/g, "");
const destination = Object.hasOwn(SHORTLINKS, alias) ? SHORTLINKS[alias] : null;

if (destination) {
  window.location.replace(destination);
} else {
  document.getElementById("checking").classList.add("hidden");
  document.getElementById("notFoundContent").classList.remove("hidden");
}
