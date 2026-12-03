import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

// Fallback colors in component CSS show only when the theme stylesheet is missing.
// They should still look like the default theme, so they are checked against theme.css itself.
const root = new URL("../src/", import.meta.url);
const theme = readFileSync(new URL("styles/theme.css", root), "utf8");
const lightBlock = theme.slice(theme.indexOf(":root {"), theme.indexOf("}", theme.indexOf(":root {")));
const lightValue = (token) => {
  const match = lightBlock.match(new RegExp(`--${token}\\s*:\\s*([^;]+);`));
  assert.ok(match, `theme.css :root declares --${token}`);
  return match[1].trim().toLowerCase();
};

// WHY: the scene footer's sun and sea are scene colors, tuned for the drawing rather than the theme.
const exempt = new Set(["components/organisms/SceneFooter/sceneFooter.css"]);

function cssFiles(dir) {
  return readdirSync(new URL(dir, root), { withFileTypes: true }).flatMap((entry) => {
    const path = `${dir}${entry.name}`;
    if (entry.isDirectory()) return cssFiles(`${path}/`);
    return entry.name.endsWith(".css") && !exempt.has(path) ? [path] : [];
  });
}

const files = [...cssFiles("components/"), ...cssFiles("sites/")];

for (const token of ["primary", "secondary", "background"]) {
  test(`component --${token} fallbacks match the default light theme`, () => {
    const expected = lightValue(token);
    const stale = [];
    for (const file of files) {
      const css = readFileSync(new URL(file, root), "utf8");
      for (const [, value] of css.matchAll(new RegExp(`var\\(--${token}\\s*,\\s*([^)]+)\\)`, "g"))) {
        if (value.trim().toLowerCase() !== expected) stale.push(`${file}: ${value.trim()}`);
      }
    }
    assert.ok(files.length > 0, "found component stylesheets");
    assert.deepEqual(stale, [], `fallbacks other than ${expected}`);
  });
}
