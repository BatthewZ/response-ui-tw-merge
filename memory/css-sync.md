# Keeping in step with the CSS package

This package carries a hand-maintained copy of the CSS package's token names. Nothing enforces
the coupling at runtime, so "is this CSS release relevant to us?" gets asked repeatedly. The
answer is narrower than it looks, and the check is cheap.

---

## What actually reaches this package

`tailwind-merge` only ever reasons about **class names**. So a CSS change matters here if, and
only if, it changes the set of utility names a consumer can write.

**Relevant** — a token is added, removed, or renamed; a whole namespace is introduced; tokens
move in or out of the universal contract (domain-specific tokens that leave the contract must
leave these arrays too, or `cn()` starts de-duplicating classes that no longer exist).

**Not relevant, however large the diff** — recoloured or re-scaled token *values*; new variable
defaults, including ones that change how an existing utility family renders; theme files; base
layer rules; docs; version bumps. None of them alter a name.

The trap is that value-only work can *look* like it lands in our territory. A change that
themes the focus-ring offset colour, for example, reads as "new focus-ring behaviour" but adds
no utility — and the affected `ring-offset-<color>` classes already resolve, because
`tailwind-merge` builds that class group from the same colour scale we already register.

## Namespace coverage is the real gap

The config registers a subset of the namespaces the CSS package defines. Adding a token to a
namespace that is already mirrored is caught by the review habit above; the CSS package
introducing a namespace this config has never registered is caught by nothing at all — no test
fails, no type complains, the classes just stop merging.

So audit by namespace, not by token. Enumerate every Tailwind theme namespace the CSS package
declares, and confirm each one is either registered here, or shadows a built-in Tailwind scale
whose names `tailwind-merge` already knows (radii, shadows and font weights typically do).
`tailwind-merge` v3 accepts far more theme keys than the three we populate, so "it isn't in our
arrays" never means "it can't be".

## How to check, in about a minute

1. Read the CSS package's changelog for the range since our last release, and classify each
   entry with the name-versus-value rule above. A release that is entirely value changes needs
   nothing from us — not even a version bump, since we take no dependency on the CSS package.
2. Extract the CSS package's declared theme variables mechanically and diff them against our
   frozen arrays. Doing it by eye across ~30 colour tokens invites a miss.
3. Probe the behaviour. Import `cn`, feed it two conflicting classes per namespace, and read the
   output — one survivor means the namespace is understood, both surviving means it is not.
   Include a case that pits a custom name against the built-in Tailwind name it competes with.

Do all three. Step 2 alone would have said the arrays were correct on a pass where step 3
showed two namespaces silently not merging.

## Downstream, when something does change

The React package pins both this package and the CSS package, and it is the only consumer that
has to move: a bump here means updating its dependency range, and the renderer's peer range
tracks the React package in turn. This package itself never needs a bump for a CSS release,
because it has no dependency on the CSS package to update — only `clsx` and `tailwind-merge`
are peers.
