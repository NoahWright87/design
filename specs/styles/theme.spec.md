# Theme Color Tokens

## Purpose
The theme stylesheet gives every site that uses the design system the same orange and purple look without any setup. Sites only define colors when they want to differ from that default.

## Related
- [Design system](../design-system.spec.md)
- [Component styling](../components/spec.md)
- [Colors example](../examples/colors.spec.md)
- [Shadow tokens](../atoms/shadows.spec.md)
- [Motion tokens](../atoms/motion.spec.md)

## Contract

### Inputs
- The theme stylesheet, imported once by the consuming site.
- The `data-theme` attribute on the root element, set by the theme toggle helpers (`light` or `dark`; light when unset).
- Optional overrides as CSS custom properties, usually written with `buildThemeCss(theme)` from a typed `Theme`.

### Outputs
- Eight semantic color tokens on the root element, for light and dark: `--foreground`, `--background`, `--primary`, `--secondary`, `--confirm`, `--danger`, `--warning`, `--overlay`.
- `defaultTheme` and `defaultDarkTheme`: the same eight light and dark values as plain strings, from the package entry and from the `@noahwright/design/palette` subpath.

### Guarantees / Constraints
- The default palette is orange and purple:
  - Light: deep plum text on a pale lavender background, an orange primary and a plum secondary.
  - Dark: lavender text on a near-black plum background, a brighter orange primary and a lighter plum secondary.
  - Confirm, danger, warning and overlay keep their green, red, yellow and translucent dark roles in both modes.
- The stylesheet is the source of truth. `defaultTheme` and `defaultDarkTheme` always hold exactly the stylesheet's values.
- The `@noahwright/design/palette` subpath loads no React and no browser APIs, so server code (image routes, icon generation, build scripts) can import it.

## Behavior
- A site that imports the stylesheet and sets no colors renders in the default palette in both modes.
- A site that sets a token, through `buildThemeCss` or its own CSS, changes only that token; every other token keeps its default.
- Switching `data-theme` swaps every token to its dark or light value at once.
- Code that cannot read CSS custom properties, such as an Open Graph image route, uses `defaultTheme` and `defaultDarkTheme` to draw in the same colors as the page.

## Interface
```ts
import { defaultTheme, defaultDarkTheme } from "@noahwright/design/palette";
import { buildThemeCss } from "@noahwright/design";

// Only what differs from the default palette.
const css = buildThemeCss({ primary: "#e11d48" });
```

## Acceptance
1. With no overrides, `--primary` resolves to orange and `--secondary` to purple in light and dark modes.
2. Every value in `defaultTheme` and `defaultDarkTheme` equals the matching token in the stylesheet's light and dark blocks. `tests/palette.test.mjs` reads both files and fails on any difference.
3. Importing `@noahwright/design/palette` pulls in no React code.
4. Overriding one token through `buildThemeCss` leaves the other seven at their defaults.
