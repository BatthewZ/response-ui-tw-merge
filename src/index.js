/**
 * tailwind-merge integration for the @batthewz/response-ui design system.
 *
 * Teaches tailwind-merge about the design system's custom utilities so that
 * conflicting classes are correctly de-duplicated by `cn()`:
 *   - responsive spacing scale: r1..r6
 *   - semantic colors: canvas, primary, surface-*, fg-*, status-*, ...
 *   - dashboard colors: trend-up/-down (+ -bg), chart-1..chart-5
 *   - heading + body text scales: h1..h6, body-1..body-3
 *
 * The token list mirrors `@batthewz/response-ui-css`. Keep them in sync when
 * adding new tokens — there is no runtime enforcement of that coupling.
 *
 * Public API:
 *
 *   - `cn(...inputs)` — the default `clsx + twMerge` helper, configured for
 *     the response-ui token list only. Use this if you have no custom tokens.
 *
 *   - `createCn(extension)` — factory that returns a `cn` aware of *both*
 *     the response-ui tokens AND any custom tokens you pass. Safe against the
 *     "forgot to spread" footgun: user arrays are concatenated onto built-ins,
 *     so you can't accidentally wipe spacing while customising color.
 *
 *   - `tailwindMergeExtension` — low-level escape hatch. The raw object that's
 *     passed to `extendTailwindMerge({ extend })`. Use this only if you need
 *     to drive `extendTailwindMerge` yourself (e.g. to tweak `classGroups`).
 *
 *   - `twMerge` — pre-configured `tailwind-merge` instance with the
 *     response-ui token list. Use this if you need `twMerge` semantics
 *     without `clsx` on top.
 *
 * Quick start (no custom tokens):
 *
 *   import { cn } from "@batthewz/response-ui-tw-merge";
 *   <div className={cn("p-r3 text-fg-primary", className)} />
 *
 * Quick start (with custom tokens):
 *
 *   // app/cn.ts
 *   import { createCn } from "@batthewz/response-ui-tw-merge";
 *   export const cn = createCn({
 *     theme: {
 *       color: ["brand-primary", "brand-accent"],
 *       spacing: ["xtra-tight"],
 *     },
 *   });
 */
import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Built-in token list mirroring `@batthewz/response-ui-css`. Frozen to make
 * accidental mutation impossible — extensions must go through `createCn` or
 * spread into a new object.
 */
export const tailwindMergeExtension = Object.freeze({
  theme: Object.freeze({
    spacing: Object.freeze(["r1", "r2", "r3", "r4", "r5", "r6"]),
    color: Object.freeze([
      "canvas",
      "primary",
      "primary-hover",
      "primary-active",
      "secondary",
      "secondary-hover",
      "accent",
      "accent-hover",
      "surface-0",
      "surface-1",
      "surface-2",
      "surface-3",
      "fg-primary",
      "fg-secondary",
      "fg-muted",
      "fg-inverse",
      "fg-on-primary",
      "fg-on-accent",
      "border-default",
      "border-strong",
      "border-focus",
      "status-error",
      "status-error-bg",
      "status-success",
      "status-success-bg",
      "status-warning",
      "status-warning-bg",
      "status-info",
      "status-info-bg",
      "trend-up",
      "trend-up-bg",
      "trend-down",
      "trend-down-bg",
      "chart-1",
      "chart-2",
      "chart-3",
      "chart-4",
      "chart-5",
    ]),
    text: Object.freeze(["h1", "h2", "h3", "h4", "h5", "h6", "body-1", "body-2", "body-3"]),
  }),
});

/**
 * Merge a user-supplied `extendTailwindMerge` config onto the response-ui
 * defaults. Arrays under `theme.*` are concatenated (built-ins first, then
 * user tokens). Non-array config keys (`classGroups`, `conflictingClassGroups`,
 * `cacheSize`, etc.) are passed through to the underlying `extendTailwindMerge`.
 *
 * Exported for cases where you want to feed the merged config into your own
 * `extendTailwindMerge` call. Most consumers should use `createCn` instead.
 */
export function mergeExtension(userExtension = {}) {
  const userTheme = userExtension.theme ?? {};
  const baseTheme = tailwindMergeExtension.theme;

  // Concat user theme arrays onto built-in arrays.
  const mergedTheme = { ...baseTheme };
  for (const key of Object.keys(userTheme)) {
    const baseList = baseTheme[key];
    const userList = userTheme[key];
    if (Array.isArray(baseList) && Array.isArray(userList)) {
      mergedTheme[key] = [...baseList, ...userList];
    } else {
      // New theme key (e.g. `animate`) that the design system doesn't define.
      mergedTheme[key] = userList;
    }
  }

  // Pass through every non-theme key as-is (classGroups, conflictingClassGroups, etc.)
  const { theme: _ignored, ...rest } = userExtension;
  return { theme: mergedTheme, ...rest };
}

/**
 * Create a `cn` function that's aware of the response-ui token list plus any
 * custom tokens you supply. Returns a `clsx + twMerge` helper ready to use.
 *
 * Pass-through for advanced `tailwind-merge` config: any keys other than
 * `theme` (e.g. `classGroups`, `conflictingClassGroups`, `cacheSize`) are
 * forwarded to `extendTailwindMerge`.
 */
export function createCn(extension = {}) {
  const twMerge = extendTailwindMerge({ extend: mergeExtension(extension) });
  return function cn(...inputs) {
    return twMerge(clsx(inputs));
  };
}

/** Pre-configured `tailwind-merge` instance — design-system tokens only. */
export const twMerge = extendTailwindMerge({ extend: tailwindMergeExtension });

/** `clsx + twMerge` helper for the design-system tokens only. */
export const cn = createCn();
