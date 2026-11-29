import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { chromium } from "@playwright/test";
import { Progress } from "../dist/index.mjs";

test("browser text layout matches across segmentation and text masks match fill masks", async () => {
  const executablePath = process.env.PROGRESS_CHROMIUM_PATH ?? (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);
  const browser = await chromium.launch({ executablePath, headless: true, args: ["--no-sandbox"] });
  try {
    const page = await browser.newPage();
    const css = readFileSync(new URL("../dist/index.css", import.meta.url), "utf8");
    const cases = ["BarHorizontal", "BarVertical", "Pie"].flatMap(shape => [0, 10].map(segments =>
      `<section data-case="${shape}-${segments}">${renderToStaticMarkup(React.createElement(Progress, { label: "Charge", text: "65%", value: 65, shape, segments, gap: 5, size: 180, style: shape === "BarHorizontal" ? { width: 300 } : undefined }))}</section>`));
    await page.setContent(`<style>${css}</style>${cases.join("")}`);
    const result = await page.evaluate(() => [...document.querySelectorAll("[data-case]")].map(section => {
      const text = section.querySelector(".nw-progress-text");
      const track = text.firstElementChild;
      const filled = text.querySelector(".nw-progress-text-fill");
      const rect = element => { const r = element.getBoundingClientRect(); const root = text.getBoundingClientRect(); return [r.x - root.x, r.y - root.y, r.width, r.height]; };
      const mask = section.querySelector(".nw-progress-cells--segmented");
      return { id: section.dataset.case, track: rect(track), filled: rect(filled),
        whitespace: getComputedStyle(filled).whiteSpace,
        textColor: getComputedStyle(filled).color,
        fillMask: mask ? getComputedStyle(mask).maskImage : null,
        textMask: mask ? getComputedStyle(filled.parentElement).maskImage : null,
        trackMask: getComputedStyle(track).maskImage,
      };
    }));
    for (const shape of ["BarHorizontal", "BarVertical", "Pie"]) {
      const continuous = result.find(entry => entry.id === `${shape}-0`);
      const segmented = result.find(entry => entry.id === `${shape}-10`);
      assert.deepEqual(segmented.track, continuous.track);
      assert.deepEqual(segmented.filled, continuous.filled);
      assert.equal(segmented.whitespace, "nowrap");
      assert.equal(segmented.textColor, continuous.textColor);
      assert.notEqual(segmented.fillMask, "none");
      assert.equal(segmented.textMask, segmented.fillMask);
      assert.equal(segmented.trackMask, "none");
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await page.locator(".nw-progress-text-fill").first().evaluate(element => getComputedStyle(element).transitionDuration), "0s");
  } finally {
    await browser.close();
  }
});
