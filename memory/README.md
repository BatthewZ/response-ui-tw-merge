# Memory — `@batthewz/response-ui-tw-merge`

Lessons kept because they cost real time and none are obvious in advance.

**Not a bug tracker and not a TODO list.** Open work belongs in issues; API rules belong in the
package's own documentation. If a line here is *status*, it has decayed — delete it. Each spoke
is self-contained: no lesson should require opening another file to understand.

| Spoke                        | The lesson                                                          |
| ---------------------------- | ------------------------------------------------------------------- |
| [css-sync.md](./css-sync.md) | Which CSS-package changes actually reach this one, and how to check. |

## The short version

1. **This package mirrors *names*, not values.** A CSS change only matters here if it adds,
   removes, or renames a utility name. Recoloured tokens, new variable defaults, docs and
   version bumps are all no-ops for the merge config.
2. **The mirror is namespace-scoped, and a missing namespace is invisible.** Nothing fails when
   the CSS package defines a namespace this config never registered — the classes simply stop
   de-duplicating. Check each namespace, don't assume coverage.
3. **Measure the merge, don't reason about it.** A three-line probe calling `cn()` on two
   conflicting classes settles in seconds what reading `tailwind-merge`'s internals will not.

Add a lesson when a pass teaches one. Prune anything that has expired: a memory file that has
gone stale is worse than an empty one, because it is still believed.
