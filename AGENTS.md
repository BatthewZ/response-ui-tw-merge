# AGENTS — @batthewz/response-ui-tw-merge

Machine-readable reference for AI assistants working with this package. Concise, exact, opinionated.

## What this package is

The JS-side companion to [`@batthewz/response-ui-css`](https://github.com/BatthewZ/response-ui-css). It teaches `tailwind-merge` about the design system's custom utility classes so `cn()` can correctly de-duplicate conflicting classes (e.g. `p-r3 p-r5` → `p-r5`).

Tiny: ~150 LOC of hand-written JS + hand-written `.d.ts`. No build step. `src/` ships as-is.

## Hard requirements

- Peer deps: `clsx ^2.1.0`, `tailwind-merge ^3.0.0`. Both stay peers so consumers don't end up with duplicate copies in their bundle.
- The token list in [`src/index.js`](./src/index.js) **must** mirror `@batthewz/response-ui-css`. There is no runtime check — adding a new spacing/color/text token in the CSS package without updating this one means `cn()` silently fails to de-duplicate those classes.

## Public API

Three layers of abstraction, from most ergonomic to least:

1. **`cn`** — default helper. Use when you have no custom tokens.
   ```ts
   import { cn } from "@batthewz/response-ui-tw-merge";
   cn("p-r3 text-fg-primary", className);
   ```

2. **`createCn(extension?)`** — factory. Use when your app adds custom tokens on top of the design system.
   ```ts
   // app/cn.ts
   import { createCn } from "@batthewz/response-ui-tw-merge";
   export const cn = createCn({
     theme: {
       color: ["brand-x"],
       spacing: ["xtra-tight"],
     },
   });
   ```
   User theme arrays are **concatenated onto** built-ins, not replaced. Non-theme keys (`classGroups`, `conflictingClassGroups`, `cacheSize`) are passed through to `extendTailwindMerge`.

3. **`mergeExtension` + `tailwindMergeExtension` + `twMerge`** — escape hatches for power users who need to drive `extendTailwindMerge` themselves.

## Editing rules

- **Never mutate `tailwindMergeExtension`.** It's frozen (deep). Always go through `mergeExtension` or `createCn` for extensions.
- **Keep `src/index.js` and `src/index.d.ts` in sync.** Types are hand-written; if you add a token to the JS array, mirror it in the TS readonly tuple.
- **Tests live in [`test/`](./test/), not in `src/`.** This keeps test files out of the published tarball without needing `.npmignore`. `files` in `package.json` lists `src` (no tests there) but not `test/`.
- **No build step.** `src/` is ESM, hand-written. Don't add a bundler.

## When the design system adds a new token

1. Add the token name to the right array in [`src/index.js`](./src/index.js) (`spacing`, `color`, or `text`).
2. Mirror it in the matching readonly tuple in [`src/index.d.ts`](./src/index.d.ts).
3. Add a test in [`test/index.test.js`](./test/index.test.js) proving the new token de-duplicates with siblings.
4. Bump the minor version (additive change, but consumers' merge cache config may benefit from awareness — a patch bump understates the change).
5. Update the CHANGELOG.

## Tests

`bun test` runs the suite. ~20 tests, ~50ms. The package uses `bun:test` (not vitest) — it's a pure-function package with no DOM, no transforms, no need for the heavier runner.

## Versioning

Pre-1.0; minor for breaking, patch for non-breaking. The React package pins this as `^0.1.0`; bumping to 0.2.0 here requires updating the dep range in the React package too.
