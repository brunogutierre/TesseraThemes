# Changelog

All notable changes to `@brunogutierre/tessera-themes` are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [0.1.0] - 2026-12-15

First release. Works with `@brunogutierre/tessera` 0.2 and 0.3.

### Added

- Four seasonal themes for Tessera, each in light and dark: `christmas`, `halloween`, `easter` and `lunar-new-year`. Every theme defines all of Tessera's semantic tokens and passes `TES_CONTRAST_PAIRS`, plus its own festive pairs.
- `provideSeasonalThemes()` registers the themes at runtime; importing the package adds their names to Tessera's theme types.
- Decoration for all 35 Tessera components in every theme: illustrated stickers, tiles and patterns, drawn as SVG files in `styles/art/<theme>/`. `ttDecor` picks a motif for one component, or turns decoration off with `none`.
- `tt-icon`: 56 two-tone festive icons, typed as `<theme>:<icon>`.
- `tt-seal`: round badges and outlined stamps for short labels, colored by the theme and tested at 4.5:1.
- `tt-garland` and `tt-ambient`: a theme garland for headers, and drifting particles with a `running` input for a WCAG 2.2.2 pause control.
- Decoration switches: hidden in forced colors and print, still under reduced motion.
