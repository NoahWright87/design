# CHANGELOG

This file documents planned and completed changes for the repository.

## Agent instructions
- DO NOT add new entries under `## Version history` unless explicitly asked to.
- DO keep a running list of changes under `## WIP`
  - Combine and summarize entries as you go.  Limit yourself to around five (5) entries about work-in-progress
  - Keep each bullet point brief.  One or two brief sentences/fragments, no huge paragraphs
  - Purpose is to SUMMARIZE.  Git history will give plenty of finer detail.

## WIP

- Add `FlowDiagram` (new organism): flowcharts from Mermaid-flavored text or JSON-shaped data (with an optional separate layout), whose edges carry color-coded streams of moving dots set in dots per minute, with loose piles for bottlenecks and two-way traffic. Lines, dots and symbols stack in that order; dots get random stable layers; reduced motion shows a still snapshot. No new dependencies.

- `FlowDiagram` labels ride the traffic: one dot per stream becomes a slow label-pill (mark leading, text trailing) that shrinks back before nodes and piles. Hover, click, tap or arrow-key any dot to hold it as a pill with a tooltip. `labelMotion="still"` (forced by reduced motion) puts labels beside their lines instead.

- Add compressed holds and puffs to hamburger and plus/minus, and a center-out selection fill with a full-state pop and smaller empty-state shrink/rebound. Preserve smooth stage handoffs and spring reversals.

- Keep every icon button’s circular surface stationary; animate SVGs for feedback. Add whole-eye closing squish/opening rise with elastic settling, lowering lid and foreshortened lashes; the lock anticipates each action, lifts and swivels around its left post, then transfers arrival momentum into a leftward opening rock or a stronger, longer closing recoil.

- Give heart and bookmark a game-style fill/drain followed by a thump when full or squish when empty, anchored at the bottom. Playback winds up, dashes into the right edge as a tapered triangle, flattens into a tall rectangle, and splits into pause bars with synchronized elastic settling; preserve reversals and reduced motion.

- Replace all twelve `ToggleIcon` glyph presets with animated SVGs and an interactive gallery. Match the Marshmallow Orbit sun/crescent reference and carry its rounded shapes and continuous damped spring across the family, preserving momentum on reversal, reduced motion, the existing API, and synchronized theme controls.

- Prepare the v1.6.0 minor release: synchronize package and lockfile versions, document installation, and move completed release notes into version history.

- Remove dead code: the unreferenced `HeaderExample`, unused imports in the portfolio site and motion lab types, and unused imports and a `navItems` list in the Header Responsive example story.
- `SceneFooter` skips its empty content row when no slots, bottom strip or children are given, so a small `seaHeight` is honored for scene-only footers.
- `Input` forwards a `ref` to its field and passes other native attributes through (`spellCheck`, `autoComplete`, `inputMode`, `onKeyDown`, …), composing `onBlur` with required validation.
- `Card` takes an `accent` color (token or any CSS color) and `accentEdge` (`left` | `top` | `none`): an edge stripe, a surface tint that follows light/dark mode, and `--card-accent` for children to reuse.
- Fix the spec-check workflow's YAML (its comment text broke out of the script block), so it runs on PRs instead of failing on every push.

## Version history

### v1.6.0
- **Public fireworks API:** `createSceneEffects()` / `useSceneEffects()` provide a typed handle shared by activities and `SceneFooter`. Trigger small or large celebrations with normalized positions and optional colors, without restarting the scene; both WebGL and flat 2D water reflect the effects.
- **Varied launches and automatic mode:** Multicolored explosions use angled ballistic paths, varied speeds, independent fuses, and varied sizes. `fireworksFrequency` controls automatic launches live.
- **Repeated triggers and lifecycle:** `fireworksParticleLimit` configures a reusable pool (2,048 by default) that recycles oldest particles at capacity. Unavailable, offscreen, Still, and reduced-motion scenes ignore triggers immediately; paused scenes clear effects without replaying stale celebrations.
- **Integration and demo:** React examples show sharing the handle through props/context; the Storybook demo includes single bursts, larger celebrations, frenzy, frequency, and live pool-size controls.

### v1.5.0

- **SceneFooter (new organism):** A taller alternative to `Footer` that hosts a scroll-revealed "scene". The server renders a complete CSS-only footer; the scene is a separate lazily loaded chunk fetched only when the footer is within a screen of view and the browser is idle, and never for reduced-motion, save-data, forced-colors or low-end devices. Failures, timeouts and slow frames fall back to the CSS version (a governor lowers quality, then freezes on the last frame and repaints it after a resize). First built-in scene: `horizon` (sun/moon rising over a reflective sea, clouds and stars confined to a sky band; about 3.8 KB gzipped plus an optional WebGL chunk). The whole sky is painted onto one surface and mirrored into the sea, so everything in it is reflected once: a WebGL shader ripples the mirror on capable (hardware-accelerated) devices, and a flat 2D mirror is the fallback (`renderer: "auto" | "webgl" | "2d"`). Custom scenes plug in via a loader function. Benchmarked on a CPU slowed 4x: away from the footer about 2-7% main thread (the original prototype's always-on layers cost 34-99%); at the footer 47-60fps with the flat mirror where the prototype managed 2-9fps. A reader override, `getFooterStyle()` / `setFooterStyle()` / `subscribeFooterStyle()` (`auto | static | flat | animated`, remembered and applied live to every mounted footer), lets a site offer a footer-style switch. The horizon's clouds stay visible at night (one white/grey sprite set, tinted warm or purple per theme), its stars turn slowly about a point far below the horizon, and its WebGL ripple has sideways, up-and-down, speed and wavelength controls, all exposed as Storybook sliders with hand-tuned defaults. A `variation` option (20% by default, rolled once per page load) makes each visit's cloud, star, drift and ripple amounts differ slightly. Future wildlife and scene ideas are in `scenefooter.todo.md`. Also adds `subscribeThemeMode()` to the theme utilities and extracts `FooterContent` (shared slot markup) from `Footer`.

### v1.4.0
- **Review fixes:** Corrected mobile Menu exit and reduced-motion selector precedence, made Motion Lab easing playheads honor live reduced-motion preferences, and removed a redundant Tailwind export replacement. Added animation-name assertions and desktop/mobile regression screenshots.
- **Motion export regression:** Added named properties to Button/Modal generated CSS so token exports contain values; limited Tailwind timing-function exports to easing tokens.

- **Remaining examples:** Added Showcase forms/navigation/metadata/focus handling, carousel playback/frame inspection/timing controls, and Header Integration nested navigation with Menu exit transitions. Added matching desktop/mobile screenshots and linked form error descriptions.

- **TextCarousel editing playground:** Added an editable Storybook preview with restart and typo frequency controls. Typewriter transitions cut and paste reordered words, repair rare typos, preserve shared casing/punctuation letters, and adjust dwell to phrase length and edit size.

- **Headers and Fonts examples:** Added hash-routed header navigation with keyboard focus handling, a modal navigation drawer, and editable font specimens; added desktop/mobile screenshot coverage.

- **Motion Lab:** Added preset shortcuts, reset, easing copy feedback, multi-format exports, and animated, focusable, screen-reader-described easing graphs.

- **Colors and spec cleanup:** Added Colors contrast/export helpers and promoted completed Colors, Contact Form, Header Responsive, and Nonsense items into current specs.

### v1.3.0
- **Consumer-site fixes (#21, #22, #23):** `CardGrid` fills its container's width, fixing rows far taller than their cards inside a vertical `Container`. `MobileNav` highlights `aria-current="page"` links, closes its dropdown on link click (`closeOnNavigate`), and spans the full `Header` width inside a slot; `MenuItem` gains a matching `current` prop.
- **Font tokens:** `--font-family`, `--font-family-heading` and `--font-family-mono` (with matching `Theme` fields) are applied to body, headings, and code. Sites that set `font-family` on `body` should set the token instead, since headings now follow `--font-family-heading`.
- **Wright Sans (new heading font):** Four weights (400/600/700/900) traced from the specimen sheets, about 9 KB each, emitted next to `dist/index.css` so pages load only the weights they use. Proportional figures by default (`tabular-nums` for equal widths) and a kerning collision floor. Source glyphs and build pipeline live in `scripts/wright-sans/`.
- **Card titles:** Set in the heading font and rendered as `h3` by default; the new `titleAs` prop picks `h2`–`h6` or `div` without changing the look.
- **Examples/Fonts Storybook pages:** Font roles, a full specimen per typeface, and a side-by-side comparison for trialling candidate fonts.

### v1.2.0
- **Mobile menu bug fix:** `Menu`'s mobile centering rule (`left: 50%` under `@media (max-width: 600px)`) was losing the cascade to the higher-specificity desktop alignment rules (`.nw-menu:not(.nw-menu--right) .nw-menu__panel` / `.nw-menu--right .nw-menu__panel`), which reset `left` back to `0`/`auto`. Combined with the mobile `translate(-50%, 0)` open animation, the panel ended up shifted half its own width off-screen, hiding the menu items entirely on phones. Fixed by matching selector specificity so the mobile override wins.
- **Hero organism + TextCarousel molecule (new):** `Hero` lays out a title/media row (media floats beside the title at every screen width, shrinking considerably on narrow ones rather than stacking below) with tagline/description/actions stacked full-width underneath — the intro-banner pattern factored out of a consuming site into a reusable organism. Title/tagline render exactly as given (no imposed heading level or styling), matching how `Header`/`Footer` slots already work, so a call site's own `Heading` keeps its `gradient`/`animateIn`/etc. Gained `background` (`subtle`/`primary`/`secondary` tint, with matching padding) and `bottomBorder` (`solid` divider or primary→secondary `gradient` bar) options for visually distinguishing a hero section. `TextCarousel` rotates a list of strings with a choice of animation (`crossfade`, `sequential`, `typewriter`); the typewriter engine and reduced-motion detection are their own exported atoms (`useTypewriter`, `usePrefersReducedMotion`) so either composes outside `TextCarousel` too. `Carousel` gained `showControls`/`decorative` props so it can double as Hero's ambient, controls-free rotating-photo media. The portfolio example site's hero section now runs on `Hero` in place of its bespoke markup.
- **Hero/TextCarousel polish:** Added the Storybook stories that were missing for both (neither showed up in the side nav despite being implemented). Fixed a reduced-motion blank gap in `TextCarousel`'s sequential mode, made `Carousel`'s `decorative` flag always force `showControls` off (a focusable control inside an `aria-hidden` region is a real a11y bug), and cleaned up a misleading alt text / CSS sizing conflict in the portfolio example. `useTypewriter` now randomizes typing speed and dwell duration around their averages (deleting stays constant, simulating a held backspace key) and adds a brief pause before typing the next word, so the effect reads as human rather than metronomic. Sequential fade and typewriter both now reserve layout space for the widest/tallest item up front, so they never shift surrounding content when items wrap to a different number of lines. Typewriter transitions are now diff-based (new `typewriterDiff` atom): a word shared between the outgoing and incoming phrase, anywhere in it, stays put instead of being cleared and retyped, and a changed word sharing a prefix with its replacement (e.g. "build" -> "builder") is edited only past that shared prefix — so "Software engineer" -> "Software builder" only touches the second word. Prefix matching and slicing are Unicode-code-point-aware (not raw UTF-16 code units), so two emoji sharing a surrogate-pair's high half are never misread as sharing a character and split into a broken glyph.
- **Hero: media aligned with title:** Media now floats beside the title specifically (in its own `.nw-hero__top` row) rather than centered against the whole tagline/description/actions column, at both wide and narrow screens — narrow screens only shrink media's width (220px → 80px), they no longer switch it to stack below. Retargeted the portfolio example's custom hero CSS to the new `.nw-hero__top`/`.nw-hero__title` class names.
- **Typewriter transitions rebuilt to mimic real editing:** `typewriterDiff` now resolves changes the way a person actually edits a sentence — starting from the caret's current position, it works backward, fully resolving each change (clearing and writing a run of wholly different words, or correcting a similar word in place) as it's reached, gliding rather than jumping through everything already correct in between, with nothing deferred to a later pass. Word-pair matching is now gated by actual Levenshtein similarity (`similarityThreshold`, not just tied alignment cost), so two unrelated words sharing one incidental letter no longer get paired. `useTypewriter`/`TextCarousel` gained a distinct, slower/more-jittery timing tier (`editTypingSpeed`/`editTypingSpeedJitter`/`editDeletingSpeed`/`editPauseBeforeTyping`) for in-place corrections versus fresh words, plus a `moveSpeed` for the caret's glide.

### v1.1.1
- **Version-drift fix:** `package.json` had been stuck at `1.0.10` in git while `1.1.0` was already published to npm from outside the repo's normal release flow; this release starts fresh above the actually-published version.
- **Automated npm publish (new):** `.github/workflows/publish.yml` handles both a push-to-`main` release path (publishes only when `package.json`'s version is ahead of what's live on the registry; fails loudly instead of publishing nothing if it's ever behind) and a pull-request preview path (publishes an ephemeral pre-release `<version>-pr<N>.<sha>` under the `pr-<N>` npm dist-tag and comments the install command, never touching `package.json` in the repo). Both live in one workflow file since npm's Trusted Publisher registration only allows one file per package. Authenticates via npm Trusted Publishing (OIDC) — no `NPM_TOKEN` secret, since npm is deprecating 2FA-bypass tokens for CI publishing. Requires a one-time "Trusted Publisher" registration on the package's npmjs.com settings.
- **Carousel (new organism):** Rotates through slides with a simple crossfade, arrow + dot navigation that loops at either end, and autoplay (configurable interval) that pauses on hover or focus. Drops straight into Card's `image` slot with no special integration needed. Closes [#13].
- **Card — expand to modal (new):** `longDescription` prop makes a card grow in place into a larger modal-like view with a darkened, non-interactive backdrop and a bouncy overshoot animation; expanded image position is configurable (`"top" | "between"`). `href` takes precedence over click-to-expand, so linked cards require the dedicated expand button.
- **Tooltip (new molecule):** Floating tooltip that shows on hover, keyboard focus, or touch. `placement` (top/bottom/left/right), `delay`/`hideDelay`, `disabled`, and arbitrary `content`. Fade+scale animation respecting `prefers-reduced-motion`. Basic building block toward #5 — modifier-key reveal behavior from that issue is not yet implemented.
- **Component backlog pass:** Card gained `mediaPosition` (top/left/right), full-surface `href` links, a top media section, and scrollable/`maxHeight` bodies; Container gained alignment/flex shortcuts and a parallax-style fixed background attachment; Button gained a loading spinner (`aria-busy`); Avatar derives initials from a full name; MenuItem supports a disabled state; Link can show an affiliate disclosure prompt.
- **Infra & tooling grooming:** Netlify build/publish config for deploy previews; Playwright story IDs and screenshot scoping fixed across all visual tests; adopted managed spec-template tooling (`/respec`, `/refine`, `/spec-backfill`); assorted PR review follow-ups (SSR-safe portfolio nav guard, tightened Card typing, decorative-only header tooltips, MIT LICENSE).
- **Form components (overhaul):** Input/Select/Checkbox/RadioGroup gain `required` validation with auto-error on blur, error waggle animation, `randomDisabledCursor`, and spring-bounce animations on Checkbox/RadioGroup. Input adds `multiline`/`rows` (textarea), email format validation. RadioGroup required-validation story uses a Submit button. Error spans now always rendered (reserved space via `min-height: 1.25em`) to prevent layout shift; `aria-live="polite"` on all error spans.
- **Molecules enriched:** Pill — `icon` + `onDismiss` + whimsical dismiss animation + neutral default color + `href`/`target` link variant (renders as `<a>` with hover outline). Heading gains `color`, `align`, `truncate`, `gradient`, `underline`, `eyebrow`, `iconStart`/`iconEnd`, `animateIn` (IntersectionObserver fade+slide on viewport entry), `anchorLink` (¶ hover button copies anchor URL to clipboard).
- **Header + Footer:** Both accept `children` fallback prop for simple/unslotted usage. Header gains `leftTooltip`/`centerTooltip`/`rightTooltip` props — CSS fade-in tooltip appears on slot hover.
- **Container + organisms:** Container gains `backgroundImage` (bug fixed), `noBorders` prop, stronger default gutter borders. Card gains `scrollable`/`maxHeight` props + `CardGrid` responsive grid wrapper (`minCardWidth`, `gap`, `columns` props). Menu bug fixed: scrollbar no longer causes layout shift. Portfolio Projects page — varied placeholder data via Nonsense atom (bug fixed).
- **ToggleIcon + HamburgerMenu:** Hamburger preset uses CSS-drawn 3-line → X (pure CSS). `HamburgerMenu` refactored as thin ToggleIcon wrapper (deprecated). Menu panel now uses `@keyframes nw-menu-enter` on mount. Pill gains `hideLabel` tooltip prop.
- **Badge + Box molecules (new):** Badge — compact notification indicator (`count`, `max`, `dot`, wraps element at top-right). Box — low-level layout primitive with padding/margin/rounded/shadow/background/`as` props.
- **Breadcrumbs organism (new):** Accessible `<nav aria-label="Breadcrumb">` with `items`, `separator`, themed link + muted current-page label. Select gains `maxVisibleItems` (listbox mode).
- **Portfolio audit:** Projects use `CardGrid`, project cards show `category` Pill (secondary), headings use `gradient`/`animateIn`. Card `--interactive` gains `:active` scale-down press animation.

### v1.0.10
- **CSS export fix:** Package now properly exports all component and theme styles. Added side-effect CSS import in main entry, exposed `dist/index.css` via package.json exports with `style` field, and converted Button CSS modules to global classes (`nw-button`, `nw-button--*`). Consuming apps automatically get styles when importing components.
- **Expanded Theme type:** Made all theme properties optional and added support for overriding all CSS variables (spacing, typography, motion, shadows) via `buildThemeCss()`, not just colors. Function now dynamically generates CSS from provided properties only.
- **Motion Lab:** Added interactive motion tuning UI for Button and Modal with separate Storybook pages. Includes bezier curve editor, live preview with sticky positioning, preset selector, and portable CSS generation. Fixes React hooks error by using single-adapter per story instead of multi-component switching.
- **Exports default condition:** Added `default` in package exports so environments resolving CommonJS/unnamed conditions can still load the ESM entry (fixes "No exports main defined" in dev site).
- **Header non-overlap default:** `Header` now defaults to sticky positioning to avoid covering page content. Use `fixed` prop to opt into fixed positioning, and apply `.nw-with-fixed-header` to the content container for a top offset when needed.
- **Scrollbar polish:** Global scrollbar now uses theme primary colors, rounded thumb, thin width, and `scrollbar-gutter: stable` to keep layout from shifting when scrollbars appear.
- **Global base reset:** Added box-sizing reset, body margin removal, and color-scheme hints so headers stay flush to page edges and don't jump when scrolling.
- **Footer non-overlap:** Footer now defaults to in-flow; optional `sticky` and `fixed` props available. `Layout` component handles flexbox automatically so footer stays at bottom on short pages without covering content.
- **Modal backdrop coverage:** Modal backdrop now spans full viewport width/height so overlay hides gutters/scrollbars completely.
- **Menu trigger fix:** Menu now clones custom triggers (e.g., `HamburgerMenu`) instead of wrapping them, preventing nested buttons and hydration mismatches.
- **Layout refactor:** `Layout` now uses flexbox internally with `.nw-layout__content` wrapper; no helper classes needed. Supports SPA routing by accepting router outlets as children—header/footer stay mounted while content swaps.
- **Next.js compatibility:** Added `"use client"` directives to Menu, Modal, and MenuItem so they work in Next.js App Router while keeping Layout and other components server-safe.
- **MobileNav component:** Pure CSS navigation using checkbox hack—fully SSR-compatible, no JavaScript required. Hamburger collapses on mobile, inline on desktop. Use this instead of Menu in server layouts.

### v1.0.9
- **Button component fully implemented:** Added variants (`solid`, `outline`, `ghost`, `text`), sizes (`small`, `medium`, `large`), semantic/custom colors, icon positioning (`left`, `right`, `center`, `top`, `bottom`), and disabled state with proper accessibility.
- **Motion system (atoms):** Added motion tokens with presets (`none`, `subtle`, `bouncy`) including distinct press/release easing curves; buttons now feature playful squish-and-bounce animations that respect `prefers-reduced-motion`.
- **Shadow tokens (atoms):** Added `--shadow-sm/md/lg` tokens that adapt to light/dark themes.
- **Design tokens expanded:** Added spacing (`--spacing-xs/sm/md/lg/xl`), typography (`--text-xs/sm/md/lg/xl`), and border radius (`--radius`) tokens for cross-component reuse.
- **Opinionated design system:** Updated root spec to clarify the system is built for personal use with minimal props and a `style` escape hatch on all components.
- **Spec framework:** Established comprehensive spec structure with atomic design taxonomy, component specs as source of truth for tests, and `*.todo.md` backlog convention; added specs for all components and example pages.

### v1.0.8
- **Modal action callbacks fixed:** added optional `id` field to `ModalActionProps` and updated `onClose` signature to pass action label/id instead of hardcoded "confirm", so each button click correctly indicates which action was chosen.
- **Theme tokens refined:** removed `--surface` token for minimalism (use `--background` directly); kept 7 core tokens: foreground, background, primary, secondary, confirm, danger, overlay.
- **Storybook autodocs enabled:** added `tags: ["autodocs"]` to all component stories for auto-generated docs pages; improved Card story controls to handle subtitle/text props correctly.
- **Modal story improvements:** fixed layout viewport to fullscreen for better modal preview visibility; corrected action button callbacks to display the actual chosen action (e.g., "You chose: No, Cancel").
- **Enhanced Showcase example:** added Card grid and interactive Modal demo to demonstrate multi-component composition and real-world usage patterns.

### v1.0.7
- Initial implementation of the highly-opinionated flex `Container` component (direction, spacing, colors, sizing) plus Storybook stories.
- Added Playwright visual regression tests for curated component variations and example pages; baselines stored in `tests/visual/*-snapshots/`.

### v1.0.6
- Implemented header framework: added `Avatar`, `HamburgerMenu`, `Menu`, and `MenuItem` components with minimal CSS using `--foreground`/`--background` tokens.
- Added Storybook stories for all new components and integration examples; updated Layout story to demonstrate complete header with menus.
- Avatar shows pointer cursor when clickable; Menu supports left/right alignment with proper positioning.
- Remove duplicate loose component files under `src/components` (Button.tsx, Heading.tsx, Link.tsx, Text.tsx); consolidate to per-component directories with `index.tsx`.
- Added highly-opinionated flex `Container` component with spacing, direction, colors, and size props plus Storybook stories.
### v1.0.5
- Make package ESM-only: added `exports` (import-only) and removed `main` to avoid advertising a CJS entrypoint.
- Stop producing CommonJS: updated `tsup.config.ts` to emit only `esm` (removed `cjs` format).
- Added components: `Header`, `Footer`, and `Layout` (Layout accepts `header`/`footer` nodes to pad content).
- Added Storybook stories for new components and updated existing stories to import from package root.

### v1.0.4
- Release: bump package to `v1.0.4` and publish to npm.

### v0.1.0 — Initial scaffold
- Project scaffold created (components, storybook, build).

