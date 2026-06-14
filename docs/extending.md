# Extending the merge config

This guide is for consumers who add their own Tailwind utilities and need
`@batthewz/response-ui-tw-merge` to merge them correctly.

This package teaches [`tailwind-merge`](https://github.com/dcastil/tailwind-merge) about a
custom design-system vocabulary so that `cn("p-r3 p-r5")` collapses to the last value
(`p-r5`) instead of emitting both and letting the cascade decide. Out of the box it knows
the responsive spacing scale (`r1..r6`), the semantic colours (`primary`, `surface-0..3`,
`fg-primary`, `status-*`, …), and the text scales (`h1..h6`, `body-1..3`).

When you introduce your own utilities, you have to tell it about them too — otherwise it
can't know that, say, `bg-brand-a bg-brand-b` conflict.

> Scope note: this package only handles *merge awareness*. **Generating** a utility like
> `bg-brand` (defining the token and exposing it via `@theme inline`) happens in your CSS
> layer — see [`@batthewz/response-ui-css`](https://github.com/BatthewZ/response-ui-css)
> and its `docs/extending.md`. The two steps are independent and you need both: one makes
> the class exist, the other makes `cn()` dedupe it.

---

## The ergonomic path — `createCn`

When your app extends the design system with its own tokens, build a project-local `cn`
that knows about **both** the built-in tokens and yours:

```ts
// app/cn.ts
import { createCn } from "@batthewz/response-ui-tw-merge";

export const cn = createCn({
  theme: {
    color: ["brand-primary", "brand-accent"],
    spacing: ["xtra-tight", "xtra-wide"],
  },
});
```

Then import `cn` from `app/cn` everywhere instead of from the package directly.

**Why a factory rather than a spread?** `createCn` **concatenates** your arrays onto the
built-ins. With a manual spread, customising one key (e.g. `color`) while forgetting to
spread the others (`spacing`, `text`) silently wiped the built-in awareness for those.
With `createCn` that footgun is impossible — every built-in stays known no matter which
keys you customise.

You can also pass through any other `tailwind-merge` config key:

```ts
export const cn = createCn({
  theme: { color: ["brand-x"] },
  classGroups: { "custom-prose": ["prose-tight", "prose-loose"] },
  cacheSize: 1000,
});
```

---

## Low-level escape hatches

For power users who want to drive `extendTailwindMerge` themselves:

```ts
import { mergeExtension, tailwindMergeExtension } from "@batthewz/response-ui-tw-merge";
import { extendTailwindMerge } from "tailwind-merge";

// `mergeExtension` does the safe concat for you:
const config = mergeExtension({ theme: { color: ["brand-x"] } });
const twMerge = extendTailwindMerge({ extend: config });

// Or use the raw built-in extension config (frozen, immutable):
const twMergeStrict = extendTailwindMerge({ extend: tailwindMergeExtension });
```

`tailwindMergeExtension` is deeply frozen, so it can't be mutated by accident — go through
`createCn` or `mergeExtension` to extend it.

---

## Pairing with your CSS tokens

The reliable workflow when adding a token is to do both halves together:

1. **Define + expose** the token in your CSS so the utility is generated — `:root`
   custom property + an `@theme inline` mapping. (See the
   [`@batthewz/response-ui-css`](https://github.com/BatthewZ/response-ui-css) extending
   guide.)
2. **Register** the same token name here via `createCn`, so `cn()` collapses conflicts.

Keep the two lists in step. A token that's generated but not registered will render fine
but won't dedupe; a token registered but not generated will dedupe a class that doesn't
exist.

---

## Checklist

- [ ] Custom utility actually generated in your CSS layer (`@theme inline`)
- [ ] Same token name registered via `createCn` (or `mergeExtension`)
- [ ] App imports `cn` from your project-local module, not the package default
- [ ] Used `createCn`/`mergeExtension` (concat) rather than a manual spread
