# Dependency advisories without an upstream fix

The demo site's production dependencies are audited in CI by
`tools/ci/npm-audit-gate.mjs`. An advisory that a released update fixes is
fixed by updating. The advisories below have no fixed release on the path the
demo uses, so they are listed in `tools/ci/npm-audit-todo.json` and tolerated
until one exists. The gate fails if any of them stops being reported or changes
severity, so this list can't outlive them.

| Advisory | Package | Severity |
| --- | --- | --- |
| [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4) | css-what | moderate |
| [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) | css-what | moderate |
| [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) | css-what | moderate |

All three are fixed in css-what 8.1.0. The demo reaches css-what through
`astro 7.5.2 > svgo 4.1.0 > css-select 6.0.0 > css-what 7.0.0`. svgo 4.1.0 is
the latest release and still depends on css-what ^7, so no Astro update can
pick up the fix. They clear when svgo releases a version on css-what ^8 and
Astro takes it.

Recorded 2026-12-17, when the demo moved to Astro 7.5.2 and Vite 8.4.4 to fix
the Astro, Vite and semver advisories that updates did resolve.
