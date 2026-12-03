# Component Styling

## Purpose
Components take their colors from the theme tokens, so a site restyles every component by setting tokens once instead of overriding each component's CSS.

## Related
- [Theme color tokens](../styles/theme.spec.md)
- [Design system](../design-system.spec.md)

## Contract

### Inputs
- The theme color tokens (`--foreground`, `--background`, `--primary`, `--secondary`, `--confirm`, `--danger`, `--warning`, `--overlay`).

### Outputs
- Component colors that follow the current theme and mode.

### Guarantees / Constraints
- Component stylesheets read colors through the theme tokens.
- Where a component stylesheet gives a fallback for `--primary`, `--secondary` or `--background`, the fallback is the default light palette's value. A component rendered without the theme stylesheet still reads as orange and purple.
- The scene footer is the exception: its sun, sky and sea are scene colors, and their fallbacks are chosen for the scene.

## Behavior
- With the theme stylesheet loaded, components show the active theme's colors and switch with the mode.
- Without it, components that declare fallbacks show the default light palette.

## Interface
Components expose no color settings beyond their documented variants. Sites change colors through the theme tokens.

## Acceptance
1. Changing `--primary` on the root restyles every component that uses the primary color.
2. A search of component stylesheets finds no `--primary`, `--secondary` or `--background` fallback other than the default light palette's values, apart from the scene footer.
