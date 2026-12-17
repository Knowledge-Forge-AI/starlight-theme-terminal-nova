# Changelog

All notable changes to `@knowledge-forge-ai/starlight-theme-terminal-nova` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.6.0] - Unreleased

Minor release regenerating the unchanged Forge Console 0.4.0 theme with Stellar Loom 0.6.0 and turning on its optional math and code editor features.

### Added

- **Math**: `$…$` and `$$…$$` render to MathML with Temml through an Astro integration the theme plugin registers; invalid TeX fails the build. Temml's stylesheet, font and license ship in `math/`, and `temml` becomes a dependency.
- **Code editor**: a CodeMirror 6 theme, exported as `./editor`, whose colours match the code blocks in both modes.

### Changed

- **Loom 0.6.0 Provenance**: Strict package provenance bound to `@knowledge-forge-ai/theme-forge-stellar-loom@0.6.0`.

## [0.5.0] - 2026-11-07

Minor package release retaining the Forge Console 0.4.0 theme/profile and the existing Loom 0.5.0 and Burst 0.7.0 inputs.

### Added

- **Shared appearance family styles**: Six opt-in Loom CSS projections with light and dark surfaces, bound to the common appearance catalog and replay inventory.

## [0.4.0] - 2026-10-30

Minor release regenerating the unchanged Forge Console theme with Stellar Loom 0.5.0 and requalifying the six canonical graphics with Stellar Burst 0.7.0.

### Added

- **Loom 0.5.0 Provenance**: Strict package provenance bound to `@knowledge-forge-ai/theme-forge-stellar-loom@0.5.0`.
- **Burst 0.7.0 Graphics Requalification**: Current requalification of the six canonical graphics appended alongside preserved historical receipts.

### Changed

- Regenerated the TypeScript distribution and book-chrome layout from the unchanged canonical theme.
- Preserved historical 0.3.0, 0.2.0 and 0.1.0 releases and assets.

## [0.3.0] - 2026-09-16

Minor release advancing Terminal Nova to full TypeScript distribution and book-chrome layout compilation via Stellar Loom 0.3.0.

### Added

- **TypeScript Compilation Pipeline**: Compiles TypeScript sources to declaration files (`dist/index.d.ts`, `dist/navigation.d.ts`, `dist/middleware.d.ts`) and JavaScript modules.
- **Book Chrome Support**: Enhanced book-chrome layout integration preserving navigation depth and reading flow.
- **Loom 0.3.0 Provenance**: Strict package provenance bound to `@knowledge-forge-ai/theme-forge-stellar-loom@0.3.0`.

### Changed

- Updated dependency baseline and compiler toolchain.
- Preserved historical 0.2.0 and 0.1.0 releases and assets.

## [0.2.0] - 2026-09-10

Minor release advancing Terminal Nova to Theme v2 and catalog component architecture with dual accent support and original vector graphics.

### Added

- **Theme v2 Architecture**: Full Theme v2 palette token sets for light and dark modes with strict role separation.
- **Dual Accent Selection**: Orange primary accent and cyan alternate accent variants selectable at generation time.
- **Catalog Components**: Catalog Hero banner route on `/overview`, nested Sidebar, card-variant Pagination, and framed PageTitle.
- **Six Canonical Graphics**: Integrated technical SVG scenes (`console-hero.svg`, `orbital-section.svg`, `workbench-layout.svg`, `palette-matrix.svg`, `component-anatomy.svg`, `data-flow-path.svg`).
- **Offline Isolation**: Zero external network requests at runtime; digest-bound assets.
- **Expressive Code Integration**: Syntax themes for light and dark modes with frame, marks, and copy controls under consumer precedence.

### Changed

- Promoted package target to 0.2.0 public release metadata.
- Preserved consumer component override precedence and cascade order.

## [0.1.0] - 2026-09-10

Initial published release on npm registry and GitHub Releases.

### Added

- **Forge Console Design**: Initial v0.1.x design featuring warm surfaces, system-sans typography, and page-title-frame component override.
- **Starlight Compatibility**: Validated against Astro 7.3.1 and Starlight 0.42.0.
- **Dual Licensing**: AGPL-3.0-or-later and commercial license options.
