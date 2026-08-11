# Changelog

All notable changes to `@batthewz/response-ui-tw-merge` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Until 1.0.0, breaking changes will bump the **minor** version.

## [Unreleased]

### Changed

- README callout distinguishing `tailwind-merge`'s `theme` config key — which names the token *namespaces* (`color`, `spacing`, `text`) whose members conflict — from a `data-theme` visual theme. This package knows nothing about visual themes and never needs to: a `data-theme` switch changes what a token resolves to, not which utilities conflict, so one `cn` is correct under every theme.

## [0.1.3] — 2026-06-21

### Changed

- `tailwind-merge` peer range narrowed from `^3.0.0` to `^3.5.0`, matching the version this package is developed and tested against. Consumers on 3.0–3.4 will see a peer warning and should upgrade.

## [0.1.2] — 2026-06-14

### Added

- [`docs/extending.md`](./docs/extending.md) — the `createCn` / `mergeExtension` workflow for teaching `cn()` about your own utilities, and how that pairs with generating the utility in your CSS layer. Linked from the README.

### Changed

- `docs/` now ships in the published tarball (added to `files`), so the extending guide is readable from `node_modules` without visiting the repo.

## [0.1.1] — 2026-06-13

### Fixed

- `createCn` / `mergeExtension` types now accept the documented top-level `theme` key (e.g. `createCn({ theme: { color: ["brand-primary"] } })`). Published 0.1.0 typed the argument as tailwind-merge's `ConfigExtension`, which nests theme under `extend`/`override` and rejected the very usage shown in the README. Runtime behaviour is unchanged — this is a type-only correction (new `ResponseUiExtension` type).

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
