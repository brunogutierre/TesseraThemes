# Tessera Themes

Seasonal themes for [Tessera](https://github.com/brunogutierre/Tessera), the Angular design system: festive palettes and decorations (Christmas and Halloween first) that restyle every Tessera component from the outside, without forking it.

**Storybook:** https://brunogutierre.github.io/TesseraThemes/. Start with the **Showcase** pages: a storefront for a fictional shop in each theme (a Christmas gift shop, a Halloween costume shop, an Easter bakery and a Lunar New Year tea house), with the garland, ambient particles, seals and festive icons.

> **Status:** Christmas, Halloween, Easter and Lunar New Year are complete, including their final SVG artwork.

## Goal

Show how a design system is extended by a separate package: new themes registered through Tessera's typed theme registry, and decoration attached through its public styling API, while keeping Tessera's accessibility guarantees (contrast, keyboard, reduced motion, forced colors).

## Stack

| Area            | Choice                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------------- |
| Base            | [`@brunogutierre/tessera`](https://www.npmjs.com/package/@brunogutierre/tessera) 0.2 or 0.3 (peer dependency) |
| Framework       | Angular 22 (standalone, signals, OnPush)                                                                      |
| Styling         | Plain CSS: custom properties, `light-dark()`, cascade layers, SVG masks                                       |
| Packaging       | ng-packagr (Angular Package Format), single entry point plus `styles/*`                                       |
| Documentation   | Storybook 10 (`@storybook/angular-vite`), deployed to GitHub Pages                                            |
| Story tests     | `@storybook/addon-vitest` + `@storybook/addon-a11y` (axe, WCAG 2.2 AA), one run per theme and mode            |
| Unit tests      | Vitest via `@angular/build:unit-test`, browser mode in headless Chromium                                      |
| Lint and format | angular-eslint (type-checked rules), Prettier                                                                 |
| Package checks  | publint, `@arethetypeswrong/cli`, `npm pack --dry-run`                                                        |

## Architecture

| Layer          | What it is                                                                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Themes         | `[data-tes-theme='christmas' \| 'halloween' \| 'easter' \| 'lunar-new-year']` define every Tessera semantic token, in light and dark, plus `--tt-*` festive tokens |
| Decoration     | Theme-scoped CSS on Tessera's public hooks (`.tes-*`, state attributes, `data-tes-part`, component tokens), in a cascade layer after Tessera's                     |
| Opt-in motifs  | A typed attribute directive picks a motif per element (a gift-box card next to a plain one)                                                                        |
| New components | `tt-*` components for decoration that needs real DOM: festive icons, seals and stamps, garlands, ambient effects                                                   |

## Decisions

- **An extension, not a fork.** Tessera stays the single source of behavior and accessibility; this package only adds themes and visuals, so every Tessera fix reaches it with a version bump.
- **No wrapper components.** `<tt-button>` around `<button tes-button>` would break Tessera's "native stays native" rule and duplicate every input. Decoration attaches to the components Tessera already renders.
- **Only public hooks.** Selectors use host classes, state attributes, `data-tes-part` and component tokens, which Tessera versions as its styling API (0.2.0). Internal class names are never targeted, so a Tessera refactor cannot break a theme silently.
- **Storybook pre-bundles Angular and Tessera together.** Tessera comes from `node_modules`, so Vite would otherwise serve `@angular/core` twice (once pre-bundled, once raw) and dependency injection fails with NG0203. `vitest.storybook.config.mts` lists both in `optimizeDeps.include`.
- **Cascade layers after Tessera's.** `tessera-themes.css` declares `tessera-themes.tokens`, `.themes` and `.decor`, so the themes override Tessera's components, decoration overrides the themes, and any unlayered app CSS still wins. A spec checks that order.
- **Theme names through module augmentation.** The package augments Tessera's `TesThemeRegistry` and registers the same names at runtime with `provideSeasonalThemes()`. A type test keeps the two lists equal, and a consumer build confirms the augmentation survives in the published typings.
- **`ttDecor` only writes an attribute.** The directive sets a typed `data-tt-decor` and adds no markup; the motif names live in `TtDecorRegistry`, which each theme extends. Styling stays in CSS, where the theme is already known.
- **Decoration obeys three global switches.** Decoration reads `display: var(--tt-decor-display, …)`, `background: var(--tt-decor-image, url(…))` and `animation-play-state: var(--tt-play, …)`; one stylesheet turns them off in forced colors and print and pauses them under reduced motion, and `ttDecor="none"` sets the same switches on a subtree. An opt-out rule that had to win on specificity was tried first and failed on parts and backgrounds.
- **Each theme's decoration is scoped.** `@scope ([data-tes-theme='christmas']) to ([data-tes-theme]:not([data-tes-theme='christmas']))` keeps a nested `tesTheme` of another theme undecorated, and component tokens are set on hosts inside the scope, since a scope does not stop inheritance.
- **Stickers share one rule.** One rule per theme holds what every sticker needs (empty content, absolute position, the switches, `var(--tt-decor-image, var(--tt-sticker))`); component rules set only `--tt-sticker` and geometry. Stickers poke out only at block-start or inline-start, never over a control. A blanket `animation: none` was rejected: it would also stop Tessera's own reduced-motion spinner pulse.
- **The rules are tests, not guidelines.** A contract test walks the package's CSS object model: every pseudo-element it creates must be empty, inert and switchable, and every animation pausable. `check:hooks` fails when the CSS uses a Tessera class, part or token the installed Tessera lacks. Each theme is tested for the full semantic token set and Tessera's 49 contrast pairs (plus its own) in light and dark, with a harness first proven on Tessera's Enterprise theme.
- **Christmas palette.** Berry red for actions, a holly-green focus ring that shows around red buttons (gold in dark mode), gold warnings and a crimson danger, kept apart from the berry red so an error never looks like a call to action. Both modes pass Tessera's 49 contrast pairs plus the theme's own.
- **Halloween palette and motifs.** Pumpkin orange for actions, a purple focus ring (slime green in dark mode), slime-green success, a candy-corn warning and a blood-red danger kept apart from the orange; parchment by day and a deep purple night in dark mode. Bats, candy corn, a witch hat, slime, bunting, ghosts and a hanging spider follow the same shared sticker rule and placement rules as Christmas, with `ttDecor="web"` and `ttDecor="ghost"` card motifs.
- **Easter palette.** Pastel surfaces need strong actions to stay readable: a deep violet primary with a raspberry focus ring (pink in dark mode), mint success, a yolk-yellow warning, sky-blue info and a red danger kept apart from the festive pink; cream by day and a deep lilac night in dark mode. The roundest radii of the three themes, like an egg. Painted eggs, bunny ears, grass, daisies, tulips, carrots and pastel bunting follow the same shared sticker rule and placement rules, with `ttDecor="bunny"` and `ttDecor="basket"` card motifs. Easter moves every year, so the calendar marks only the selected day.
- **Lunar New Year palette.** Lacquer red for actions with gold accents and a bronze-gold focus ring (gold in dark mode), jade success, a gold warning, teal info and a cool crimson danger kept apart from the vermilion actions, as in Christmas; rice-paper cream by day and dark red lacquer in dark mode. Lanterns, knots, coins, ingots, red envelopes, firecrackers, fireworks, plum blossoms, cloud curls and lantern strings follow the shared sticker and placement rules, with `ttDecor="dragon"`, `ttDecor="lion"` and `ttDecor="envelope"` card motifs. The festival moves every year, so the calendar marks only the selected day. The art brief adds cultural care: no characters, nothing in fours, no mourning motifs.
- **Icons are background images named by a typed map.** The icons are two-tone illustrations, so they cannot follow `currentColor` the way Tessera's line icons do; a background image keeps the drawing a plain file that final art replaces in place. Names are `<theme>:<icon>` because each theme brings its own set and future themes may reuse a word. Unlike decoration, icons can carry meaning, so they stay visible in forced colors and print (the decoration contract exempts the `tessera-themes.components` layer).
- **Motion stays inside WCAG 2.2.2.** Moving content that starts by itself and lasts more than 5 seconds needs a pause control. The garland twinkles for 4 seconds, so it needs none; the ambient runs on, so it takes a `running` input instead of hiding a toggle of its own, and the app puts the control where its settings live. Particle positions are computed from their index, not `Math.random()`, so server and client render the same markup.
- **Visual regression in the official Playwright image.** 73 baselines: the component gallery, the decorated component pages, seals and the garland hero in every theme and mode, the four storefronts in both modes, and the icon set. Screenshots only compare reliably with the same browser build and fonts, so they are rendered in `mcr.microsoft.com/playwright` locally (podman) and in CI, with Tessera's tight per-pixel threshold (0.02). Animations are disabled in captures, so particles and twinkles never make a test flaky.
- **Art as files, briefed for an illustrator.** Each sticker and tile is an SVG in `styles/art/<theme>/`, referenced by path from the CSS (app bundlers copy or inline it). Final art replaces a file in place, with no code change; [`docs/art/christmas.md`](docs/art/christmas.md), [`docs/art/halloween.md`](docs/art/halloween.md), [`docs/art/easter.md`](docs/art/easter.md) and [`docs/art/lunar-new-year.md`](docs/art/lunar-new-year.md) specify every file (viewBox, display size, use, palette, outline). Christmas includes 20 decorative SVGs and 14 festive icons; Halloween includes 17 decorative SVGs and 14 festive icons; Easter includes 18 decorative SVGs and 14 festive icons; Lunar New Year includes 17 decorative SVGs and 14 festive icons. The local [Christmas](docs/art/christmas-preview.html), [Halloween](docs/art/halloween-preview.html), [Easter](docs/art/easter-preview.html) and [Lunar New Year](docs/art/lunar-new-year-preview.html) art galleries preview them on light and dark backgrounds.
- **Own prefix (`tt`).** Components, directives, CSS variables and attributes use `tt`; themes still register under Tessera's `data-tes-theme`, so one switch drives both.

## Usage

```bash
npm install @brunogutierre/tessera @brunogutierre/tessera-themes
```

1. Add both stylesheets to the `styles` of your `angular.json`, Tessera's first:
   `node_modules/@brunogutierre/tessera/styles/tessera.css`, then
   `node_modules/@brunogutierre/tessera-themes/styles/tessera-themes.css`.
2. Register the themes next to Tessera:

```ts
bootstrapApplication(App, {
  providers: [provideTessera({ theme: 'christmas' }), provideSeasonalThemes()],
});
```

Importing the package also adds `christmas`, `halloween`, `easter` and `lunar-new-year` to Tessera's theme names, so `theme.set('halloween')` and `tesTheme="christmas"` type-check.

Pick a motif for one component, or turn a theme's decoration off, with `ttDecor`:

```html
<tes-card ttDecor="none">…</tes-card>
```

Show a festive icon with `tt-icon`. Its 56 names are typed as `<theme>:<icon>`, so a typo fails at compile time. Icons are decorative unless they get a `label`, keep their own colors in every theme, and take `1.5em` (or `--tt-icon-size`):

```html
<tt-icon name="christmas:snowflake" /> <tt-icon name="halloween:pumpkin" label="Halloween sale" />
```

Mark an offer with `tt-seal`, a round badge or an outlined stamp. Its label is real text, colored by the active seasonal theme (`--tt-seal-fill`, `--tt-seal-ink`, tested at 4.5:1 in light and dark) and by Tessera's primary colors in any other theme:

```html
<tt-seal>-20%</tt-seal> <tt-seal shape="stamp" icon="christmas:gift">Gift ready</tt-seal>
```

Dress a header or a hero with the theme's garland (lights, pennants or lanterns), and let particles drift over a page or a section (snow, bats, daisies or plum blossoms):

```html
<header><tt-garland /> …</header>
<tt-ambient [running]="animations()" />
<section style="position: relative"><tt-ambient contained density="low" /> …</section>
```

Both are decoration: hidden from assistive technology, in forced colors and in print, and still under reduced motion. The garland twinkles for 4 seconds and stops. The ambient keeps moving, so WCAG 2.2.2 asks for a pause control: bind `running` to a switch the user can reach.

## Development

```bash
npm install
npm test               # unit tests in headless Chromium
npm run test:coverage  # with the 80% coverage gate
npm run lint
npm run check:hooks    # every Tessera class, part and token the CSS uses exists
npm run format:check
npm run check:package  # build, publint, attw, npm pack --dry-run
npm run storybook      # http://localhost:6006
npm run test:stories   # every story, axe included, once per theme and mode
npm run test:stories -- enterprise-dark   # one combination
npm run build-storybook && npm run test:visual:container   # 73 screenshots in the Playwright image
```

## Releases

Versions follow SemVer and are listed in [CHANGELOG.md](CHANGELOG.md). Publishing a GitHub Release `vX.Y.Z` runs `.github/workflows/publish.yml`: it checks that the tag matches the package version, runs lint, the hooks check, tests and package checks, and publishes to npm with provenance through npm Trusted Publishing (OIDC, no token).

## License

[MIT](LICENSE)
