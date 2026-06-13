import type { ClassValue } from "clsx";
import type { ClassNameValue, ConfigExtension } from "tailwind-merge";

/**
 * tailwind-merge extension config that mirrors the token list used by
 * `@batthewz/response-ui-css` (responsive spacing, semantic colors, heading
 * and body text scales).
 *
 * Re-exported so consumers who want to drive `extendTailwindMerge` themselves
 * have a starting point. Prefer `createCn` for the common case.
 */
export declare const tailwindMergeExtension: {
  readonly theme: {
    readonly spacing: readonly ["r1", "r2", "r3", "r4", "r5", "r6"];
    readonly color: readonly [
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
    ];
    readonly text: readonly [
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "body-1",
      "body-2",
      "body-3",
    ];
  };
};

/**
 * Merge a user-supplied `extendTailwindMerge` config onto the response-ui
 * defaults. Theme arrays are concatenated (built-ins first, then user tokens);
 * other config keys (`classGroups`, `conflictingClassGroups`, `cacheSize`,
 * etc.) are passed through. Most consumers should use `createCn` instead;
 * use this only if you need to feed the merged config into your own
 * `extendTailwindMerge` call.
 */
export declare function mergeExtension<T extends ConfigExtension<string, string>>(
  userExtension?: T,
): ConfigExtension<string, string>;

/**
 * Create a `cn` function that's aware of the response-ui token list plus any
 * custom tokens you supply.
 *
 * @example
 * ```ts
 * // app/cn.ts
 * import { createCn } from "@batthewz/response-ui-tw-merge";
 * export const cn = createCn({
 *   theme: {
 *     color: ["brand-primary", "brand-accent"],
 *     spacing: ["xtra-tight"],
 *   },
 * });
 * ```
 */
export declare function createCn<T extends ConfigExtension<string, string>>(
  extension?: T,
): (...inputs: ClassValue[]) => string;

/** Pre-configured `tailwind-merge` instance — design-system tokens only. */
export declare const twMerge: (...classLists: ClassNameValue[]) => string;

/** `clsx + twMerge` helper for the design-system tokens only. */
export declare function cn(...inputs: ClassValue[]): string;
