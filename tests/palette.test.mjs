import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

// palette.ts only needs a type from the package entry, so transpiling it alone is enough.
const source = readFileSync(new URL("../src/styles/palette.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
const { defaultTheme, defaultDarkTheme } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

const css = readFileSync(new URL("../src/styles/theme.css", import.meta.url), "utf8");

/** Custom properties declared directly in the first rule whose selector matches exactly. */
function declarations(selector) {
  const start = css.indexOf(`${selector} {`);
  assert.notEqual(start, -1, `theme.css has a ${selector} rule`);
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start)).replace(/\/\*[\s\S]*?\*\//g, "");
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
  );
}

const normalize = (value) => value.toLowerCase().replace(/\s+/g, "");

for (const [label, selector, palette] of [
  ["light", ":root", defaultTheme],
  ['dark', ':root[data-theme="dark"]', defaultDarkTheme],
]) {
  test(`theme.css ${label} colors match the exported ${label} palette`, () => {
    const declared = declarations(selector);
    for (const [token, value] of Object.entries(palette)) {
      assert.ok(token in declared, `theme.css ${selector} declares --${token}`);
      assert.equal(normalize(declared[token]), normalize(value), `--${token} (${label})`);
    }
  });
}
