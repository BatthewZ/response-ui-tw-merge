# Changelog

All notable changes to `@batthewz/response-ui-tw-merge` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Until 1.0.0, breaking changes will bump the **minor** version.

## [0.2.0] — 2026-06-13

### Added

- **Trend + chart colors** to the merge color config so `cn()` de-duplicates them: `trend-up` / `trend-up-bg`, `trend-down` / `trend-down-bg`, and the categorical palette `chart-1`..`chart-5`. Mirrors the new tokens in [`@batthewz/response-ui-css@0.6.0`](../response-ui-css/CHANGELOG.md). Both [`src/index.js`](./src/index.js) and the hand-written [`src/index.d.ts`](./src/index.d.ts) tuple are updated in lockstep.

## [0.1.0] — 2026-06-05

Initial release.

### Added

- `cn(...inputs)` — `clsx + tailwind-merge` helper pre-configured for the response-ui design-system token list.
- `createCn(extension?)` — factory that returns a `cn` aware of both the response-ui tokens AND any custom tokens you supply. Safe against the "forgot to spread" footgun: user theme arrays are concatenated onto built-in arrays, so customising one theme key (e.g. `color`) doesn't wipe awareness of other built-ins (e.g. `spacing`, `text`).
- `mergeExtension(extension?)` — low-level helper that merges a user `extendTailwindMerge` config onto the response-ui defaults. Pass-through for non-theme keys (`classGroups`, `conflictingClassGroups`, `cacheSize`).
- `twMerge` — pre-configured `tailwind-merge` instance (design-system tokens only) for callers who want `twMerge` semantics without `clsx` on top.
- `tailwindMergeExtension` — the raw, frozen extension config. Escape hatch for power users who need to drive `extendTailwindMerge` themselves.

### Built-in token list

Mirrors `@batthewz/response-ui-css`:

- **Spacing:** `r1`..`r6`
- **Colors:** `canvas`, `primary` (+ `-hover`, `-active`), `secondary` (+ `-hover`), `accent` (+ `-hover`), `surface-0`..`surface-3`, `fg-primary`, `fg-secondary`, `fg-muted`, `fg-inverse`, `fg-on-primary`, `fg-on-accent`, `border-default`, `border-strong`, `border-focus`, `status-{error,success,warning,info}` (+ `-bg`)
- **Text scales:** `h1`..`h6`, `body-1`..`body-3`
