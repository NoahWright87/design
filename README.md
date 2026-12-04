# @noahwright/design

This is a ***hyper-minimal React design system*** I'm using as a playground.  That means:

- 💻 Modern browsers only.  Makes things a lot simpler and supports *most* people.
- ⚠️ I'm "learning in public" and may break things along the way.  Use at your own risk.
- 🤖 Agents will do most of the heavy lifting.  Guiding them to build the site is half the project. 

## Install

```bash
npm i @noahwright/design
# or: pnpm add @noahwright/design
```

Peer deps required in your app:
- react
- react-dom

## What’s included

- **Core components**: `Button`, `Link`, `Heading`, `Text`, `Header`, `Footer`, `Layout`, `Container`, `Card`, `Modal`
- **Utility components**: `Avatar`, `HamburgerMenu`, `Menu`, `MenuItem`
- **Base CSS**: `src/styles/theme.css` with semantic color tokens (`--foreground`, `--background`, `--primary`, `--secondary`, `--confirm`, `--danger`, `--overlay`)
- **Theme utilities**: `Theme` type, `buildThemeCss(theme)` function, light/dark toggle (`setThemeMode`, `toggleThemeMode`, `getThemeMode`)

## Usage (components)

This example uses the `ThemeToggle` component defined in [Light/Dark Theme Toggle](#lightdark-theme-toggle) below.

```tsx
import {
  Button,
  Link,
  Heading,
  Text,
  Header,
  Card,
  Modal,
  Menu,
  MenuItem,
  setThemeMode,
  toggleThemeMode,
} from "@noahwright/design";
import { useState } from "react";

export function Example() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Header
        left={<span>Logo</span>}
        center={<Heading level={2}>My App</Heading>}
        right={<ThemeToggle />}
        mobileMenu={<Menu trigger="≡" items={[]} />}
      />

      <main>
        <Card title="Welcome" subtitle="To the design system">
          <Text>A hyper-minimal, highly opinionated system.</Text>
          <Button onClick={() => setIsModalOpen(true)}>Learn More</Button>
        </Card>

        <Modal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="About This System"
          actions={[{ label: "Got it", variant: "primary" }]}
        >
          <Text>Built for learning, built in public, and built by agents.</Text>
        </Modal>
      </main>
    </>
  );
}
```

## Progress indicators

Use one `Progress` component with `shape="BarHorizontal" | "BarVertical" | "Pie" | "Ring"`.
All shapes share normalization, value-based colors, segments, labels, layers, and
completion-timed endpoint pulses. `segments={0}` or `segments={null}` means continuous.

```tsx
import { Progress } from "@noahwright/design";

<Progress label="Completion" shape="Ring" value={65} labelPosition="bottom" />
<Progress label="Health" value={35} colorRanges={[
  { upTo: 10, color: "var(--danger)" },
  { upTo: 50, color: "var(--warning)", textColor: "var(--foreground)" },
  { upTo: 100, color: "var(--confirm)" },
]} />
```

Each range is an inclusive upper percentage threshold. It changes the entire
series' color based on that series' effective value, rather than painting fixed
color bands along the track.

Layers define styling. Series define sequential amounts within a layer:

```tsx
<Progress label="Player status" shape="Pie" size={200} labelPosition="bottom"
  text="Health and shield" layers={[
    { id: "health", label: "Health", appearance: "solid", series: [
      { id: "hp", label: "Safe health", value: 75, color: "var(--danger)" },
      { id: "poison", label: "Pending poison", value: 10, color: "var(--confirm)" },
    ] },
    { id: "shield", label: "Shield", appearance: "hatched", series: [
      { id: "shield", label: "Shield charge", value: 60, color: "var(--primary)" },
    ] },
  ]} />
```

Health occupies 0–75%, poison occupies 75–85%, and 85–100% stays empty.
The same data works on every shape. Bars overlap styled layers in array order.
Radial layers are concentric: the first is innermost, subsequent layers surround it.
Pie has an inner disk; Ring has an open center. Layers support `solid`, `hatched`,
and `outline` appearances, `opacity`, and `outlineWidth`.

Layers have independent capacities (`max`, defaulting to root max). Series use
amounts, not endpoints, and may each have their own color ranges. Overflow clips
later series to remaining capacity; negative/nonfinite amounts consume zero.
Stable IDs identify layers and series; duplicate IDs use the first entry.
Explicit `layers` replace the scalar shortcut. The first layer total controls the
default percentage and endpoint pulse.

Label positions are `center`, `top`, `bottom`, `left`, `right`, or `none`.
By default, visible text includes `label` followed by the percentage (for example,
`Health 85%`). Setting `label` updates both the visible text and accessible name.
`text` accepts a string, a formatter receiving normalized state, or false.
Decorative `children` can replace visible text, including a render function;
`className` and `style` support app wrappers. Layered and segmented labels use a
transparent background so fills, patterns, and gaps stay visible. Scalar bars and
pies use the same split-color text in continuous and segmented modes, including
track-colored text over segment gaps. Every explicit layer and series exposes its
own accessible numeric value.
Centered vertical-bar text rotates 90 degrees counterclockwise along the bar;
fill and gap masks stay aligned. Outside labels remain upright.

`size`, `thickness`, and `layerGap` configure radial geometry; `rounded` applies to
bars. `gap` is pixels for bar segments and degrees for radial segments. All shapes
support segmentation. Full pulses outward and empty pulses inward after visible
movement completes; `pulse={false}` disables feedback. Reduced motion disables
animation. Smooth sweep interpolation uses registered CSS properties in modern browsers.

Applications own timer, XP, poison, damage, and scrolling state. Pure helpers
`getProgressState`, `getProgressColor`, `getProgressText`, and
`resolveProgressLayers` are exported alongside the component.

Explore **Components → Molecules → Progress** and **Examples → Progress indicators → Showcase**
in Storybook (`npm run storybook`). The showcase has six independently editable
series across three styled layers, per-series color/range controls, presentation
and label settings, a resolved-value legend, and empty/fill/reset controls.

## Theming (typed, build-time + runtime toggle)

The default palette is orange and purple, in light and dark modes, so a site
that uses it needs no theme file at all. For places CSS custom properties can't
reach (generated icons, Open Graph images, canvas), import the same values:

```ts
import { defaultTheme, defaultDarkTheme } from "@noahwright/design/palette";

const orange = defaultTheme.primary; // "#d75b1d"
```

`@noahwright/design/palette` holds only the colors, so server code such as a
Next.js Open Graph image can use it without loading the components. The main
entry exports the same two objects.

To use different colors, create a typed `theme.ts` with only the tokens you change:

```ts
// theme.ts
import type { Theme } from "@noahwright/design";

export const theme: Theme = {
  primary: "#2563eb",
  secondary: "#9333ea",
};
```

Generate `public/theme.css` at build time:

```ts
// scripts/build-theme.ts
import { writeFileSync } from "node:fs";
import { buildThemeCss } from "@noahwright/design";
import { theme } from "../theme";

writeFileSync("public/theme.css", buildThemeCss(theme), "utf8");
```

### Light/Dark Theme Toggle

Use `setThemeMode`, `getThemeMode`, or `toggleThemeMode`:

```tsx
import { useEffect, useState } from "react";
import { ToggleIcon, getThemeMode, subscribeThemeMode, toggleThemeMode } from "@noahwright/design";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(getThemeMode() === "dark");
    return subscribeThemeMode(mode => setDark(mode === "dark"));
  }, []);
  return (
    <ToggleIcon
      preset="moon-sun"
      isToggled={dark}
      onChange={() => setDark(toggleThemeMode() === "dark")}
    />
  );
}
```

The system applies a `data-theme="dark"` attribute to `<html>` and provides dark-mode colors via CSS variable overrides. Customize dark colors in your theme or update `src/styles/theme.css`.

## Animated SVG icons

`ToggleIcon` includes twelve presets with full rounded strokes and continuous,
reversible Marshmallow Orbit spring motion: `hamburger`, `moon-sun`, `circle`, `arrow`, `plus-minus`, `eye`,
`play-pause`, `mute`, `thumbs`, `heart`, `bookmark`, and `lock`. Existing props
remain supported. Set `size` to `sm`, `md`, or `lg`; use `label` for a custom action.

```tsx
<ToggleIcon preset="heart" onChange={liked => console.log(liked)} />
<ToggleIcon preset="play-pause" isToggled={playing} onChange={setPlaying} />
```

`moon-sun` shows the current mode: sun when false, crescent when true. Connect it
to the theme utilities as above. SVGs inherit text color. The sun/moon matches the Marshmallow Orbit reference
with capsule rays that emerge outward, rotate, and overshoot, plus a slim crescent
that briefly thins on return. All presets retain spring momentum when toggled
mid-motion; reduced motion applies state changes immediately. Keyboard focus, action
labels, and pressed state are built in. `HamburgerMenu` inherits the new SVG motion.
Preview the collection in Storybook under **Examples → Animated Icons → Collection**.

## Old browser redirect (optional)

```html
<script>
  if (!("CSS" in window) || !CSS.supports("color", "color-mix(in srgb, white 50%, black)")) {
    location.href = "/fallback.html";
  }
</script>
```

## SSR (build-time theme, optional inline style)

For static/build-time theme injection:

```ts
// scripts/build-theme.ts
import { writeFileSync } from "node:fs";
import { buildThemeCss } from "@noahwright/design";
import { theme } from "../theme";

writeFileSync("public/theme.css", buildThemeCss(theme), "utf8");
```

Or inline via SSR:

```tsx
// Next.js Server Component layout
import { buildThemeCss } from "@noahwright/design";
import { theme } from "../theme";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <head>
        <style id="nw-theme" dangerouslySetInnerHTML={{ __html: buildThemeCss(theme) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

No runtime side effects at module level; fully SSR-safe.

## Philosophy & Constraints

- No Tailwind/SCSS/LESS/styled-components/emotion/CSS-in-JS/PostCSS.
- No layout/spacing/animation utilities yet.
- No extra props: the wrappers are intentionally tiny.
- Add capabilities **only when needed** in your apps.

## Dev / Storybook

```bash
npm i
npm run storybook
```

## Trigger Horizon fireworks from React

The fireworks API is included in v1.6.0. After that release is published, install it in
your consuming app:

```bash
npm install @noahwright/design@^1.6.0
```

Create a stable handle with `useSceneEffects()` (or `createSceneEffects()` outside React).
Pass it to `SceneFooter` through `effects`, and share it with an activity through props or
your app's React context. Keep spelling, scoring, and quiz decisions in your app:

```tsx
import { SceneFooter, useSceneEffects } from "@noahwright/design";
import type { SceneEffects } from "@noahwright/design";

function Activity({ effects }: { effects: SceneEffects }) {
  // Call these from your app's correct-answer and quiz-completion handlers.
  const onCorrectAnswer = () => effects.trigger({ type: "firework" });
  const onQuizFinished = () => effects.trigger({ type: "firework", size: "large" });
  return <>
    <button onClick={onCorrectAnswer}>Correct answer</button>
    <button onClick={onQuizFinished}>Quiz finished</button>
  </>;
}

export function LearningPage() {
  const effects = useSceneEffects();
  return <>
    <Activity effects={effects} />
    <SceneFooter scene="horizon" effects={effects} bottom="Learning together" />
  </>;
}
```

`effects.trigger({ type: "firework", position: { x: 0.5, y: 0.55 },
color: "var(--confirm)", size: "small" })` returns `true` when at least one attached
footer can receive it. This optional availability result can be ignored in event handlers;
live Horizon scenes always create new fireworks, recycling oldest particles at capacity.
Unavailable scenes remain quiet. The default is a single
modest multicolor burst at a fresh random sky position; `"large"` launches a larger
staggered group. Each shell has a different angled launch, speed, fuse, and explosion
size. Rockets rise slowly and decelerate under gravity; longer fuses let them start
falling before bursting. Omitted colors choose a new saturated three-color palette
per shell. An explicit color keeps the explosion in that chosen color.
Positions are normalized: x runs left to right and y runs
from sky top to horizon. Finite values are clamped to 0–1; nonfinite values use defaults.
Colors accept CSS colors or a single `var(--token)` resolved against the footer at
trigger time; invalid explicit colors fall back to the scene's sun-light color. Color alpha is discarded.
Bursts near an edge may be clipped by the sky band.

Triggers use the current scene instance; they never serialize into `sceneOptions`,
reload assets, reset the sky, or restart the scene. Changing the shared handle only
changes its subscription. Separate handles isolate activities; a deliberately shared
handle broadcasts to every attached eligible footer.

For a continuous show, set a requested average launch frequency in shells per second:

```tsx
<SceneFooter fireworksFrequency={1.5} bottom="Learning together" />
```

`fireworksFrequency` defaults to `0` (off), and treats negative or
nonfinite values as off. Change it live with React state; updates preserve the scene
and its assets. Automatic shells choose random positions, multicolor palettes, flight
speeds, fuses, and sizes; manual triggers can still overlap them. Launch intervals
vary around the chosen rate for a natural rhythm. High rates are paced by the existing
scene frame rate, with no artificial eight-per-second cap. Setting the rate to zero stops new
launches while existing effects finish. Still, static fallbacks, reduced motion,
hidden tabs, offscreen footers, and frozen scenes pause the show and clear active
effects. Returning to view starts a fresh interval, with no missed launches replayed.

Effects are **dropped, never queued**, before loading, offscreen, in a hidden tab,
after unmount/destruction, in Still/static or reduced-motion mode, on static-fallback
devices, or after the performance governor freezes the scene. Active bursts are cleared
when the footer leaves view, the tab hides, or the governor freezes it. Returning to the
footer plays only new events. Visibility refers to the footer: an activity higher on
the page can trigger it only while the footer is visible.

Click as often as you like. `fireworksParticleLimit` controls a reusable pool that
defaults to **2,048 particles**, including shells still rising or waiting on a fuse:

```tsx
<SceneFooter effects={effects} fireworksParticleLimit={8192} />
```

The limit updates live without replacing the scene. At capacity, each new trigger
recycles the oldest particles first, preserving the newest fireworks. Retired and
expired records are reused; the pool allocates on demand rather than reserving the
entire configured size. Fractional limits round down, values below one become one,
and nonfinite limits restore the default. Lowering the limit immediately retires
oldest particles and releases spare records above it. Even tiny limits allow new
shots; celebrations reduce their group/detail count to fit. Quality still controls
shell detail and rendering resolution/frame rate, while the configured total limit
stays the same. Pause clears active effects; destruction releases the whole pool.

Each group finishes in under six seconds and shares
the existing capped frame loop. Fireworks are drawn into the sky before either water
renderer reflects it. Reflections cover only the sky rows that fit in the sea, like
the existing sun, clouds, and stars. Custom scenes can optionally implement
`SceneInstance.trigger`, `clearEffects`, `setFireworksFrequency`, and `setFireworksParticleLimit`; unsupported scenes
return `false` for triggers and ignore the automatic rate.

Storybook's **Examples → Scene fireworks → Shared trigger** demo includes both sizes,
water modes, multicolor/explicit-color choices, a frenzy button, a live particle-limit
input, automatic mode with a frequency input,
theme switching, Still, and mount/unmount controls.

## Build the library

```bash
npm run build
```

This produces ESM + CJS + types in `dist/`. Publish with:

```bash
npm publish --access public
```

---

## Repository notes

- Agent guidance: See `AGENTS.md` for machine-focused instructions and conventions.
- Changelog: Add entries to `CHANGELOG.md` before committing changes or opening a PR.
