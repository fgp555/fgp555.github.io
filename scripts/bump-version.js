const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..", "docs");
const template = path.join(__dirname, "app", "build.js");
const pad = number => String(number).padStart(2, "0");
const now = new Date();
const version = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}T${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;

function versionUrl(value) {
  if (!value || /^(?:[a-z][a-z\d+.-]*:|\/\/|#|\$)/i.test(value) || /[{}<>\s]/.test(value)) return value;
  const hashAt = value.indexOf("#");
  const hash = hashAt < 0 ? "" : value.slice(hashAt);
  const beforeHash = hashAt < 0 ? value : value.slice(0, hashAt);
  const queryAt = beforeHash.indexOf("?");
  const pathname = queryAt < 0 ? beforeHash : beforeHash.slice(0, queryAt);
  const query = queryAt < 0 ? "" : beforeHash.slice(queryAt + 1);
  if (!pathname) return value;
  const parts = query ? query.split("&").filter(part => !/^v(?:=|$)/.test(part)) : [];
  parts.push("v=" + version);
  return pathname + "?" + parts.join("&") + hash;
}

function updateAttribute(tag, attribute) {
  const pattern = new RegExp("(\\b" + attribute + "\\s*=\\s*)([\"'])([^\"']*)\\2", "i");
  return tag.replace(pattern, (match, prefix, quote, value) => prefix + quote + versionUrl(value) + quote);
}

function updateHtml(content) {
  return content.replace(/<script\b[^>]*\bsrc\s*=\s*(?:"[^"]*"|'[^']*')[^>]*>|<link\b[^>]*>/gi, tag => {
    if (/^<script\b/i.test(tag)) return updateAttribute(tag, "src");
    const rel = tag.match(/\brel\s*=\s*(["'])(.*?)\1/i);
    if (!rel || !/\b(?:stylesheet|modulepreload)\b/i.test(rel[2])) return tag;
    return updateAttribute(tag, "href");
  });
}

function updateImports(content, extension) {
  if (extension === ".css") {
    return content.replace(/(@import\s+(?:url\(\s*)?)(["'])([^"']+)\2/gi,
      (match, prefix, quote, url) => prefix + quote + versionUrl(url) + quote);
  }
  if (extension === ".js" || extension === ".mjs") {
    return content.replace(/(\bimport\s*(?:\(\s*|(?:[^"'\n]*?\sfrom\s*)?))(["'])([^"'\n]+)\2/g,
      (match, prefix, quote, url) => prefix + quote + (/^(?:\.{1,2}\/|\/)/.test(url) ? versionUrl(url) : url) + quote);
  }
  return content;
}

function processFile(file) {
  const extension = path.extname(file).toLowerCase();
  const original = fs.readFileSync(file, "utf8");
  let updated = extension === ".html" || file === template ? updateHtml(original) : original;
  updated = updateImports(updated, extension);
  if (updated !== original) {
    fs.writeFileSync(file, updated, "utf8");
    console.log("Actualizado: " + path.relative(path.join(__dirname, ".."), file));
  }
}

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.isFile() && /\.(?:html|css|js|mjs)$/i.test(entry.name)) processFile(file);
  }
}

walk(root);
processFile(template);
console.log("Versión de caché: " + version);
