import { describe, expect, test } from "bun:test";

import { cn, createCn, mergeExtension, tailwindMergeExtension } from "../src/index.js";

describe("cn — design-system tokens only", () => {
  test("de-duplicates conflicting r-spacing", () => {
    expect(cn("p-r3 p-r5")).toBe("p-r5");
    expect(cn("gap-r1", "gap-r6")).toBe("gap-r6");
  });

  test("de-duplicates conflicting semantic colors", () => {
    expect(cn("text-fg-primary text-fg-muted")).toBe("text-fg-muted");
    expect(cn("bg-surface-1", "bg-surface-3")).toBe("bg-surface-3");
  });

  test("de-duplicates conflicting trend colors", () => {
    expect(cn("text-trend-up text-trend-down")).toBe("text-trend-down");
  });

  test("de-duplicates conflicting chart colors", () => {
    expect(cn("bg-chart-1 bg-chart-3")).toBe("bg-chart-3");
  });

  test("keeps trend fg + bg together (no false conflict)", () => {
    expect(cn("text-trend-up bg-trend-up-bg")).toBe("text-trend-up bg-trend-up-bg");
  });

  test("de-duplicates conflicting text scales", () => {
    expect(cn("text-h1 text-h2")).toBe("text-h2");
    expect(cn("text-body-1", "text-body-3")).toBe("text-body-3");
  });

  test("keeps non-conflicting classes", () => {
    const result = cn("p-r3 text-fg-primary bg-canvas");
    expect(result).toContain("p-r3");
    expect(result).toContain("text-fg-primary");
    expect(result).toContain("bg-canvas");
  });

  test("handles clsx conditional inputs", () => {
    expect(cn("p-r3", false && "p-r1", null, undefined, "text-h2")).toBe("p-r3 text-h2");
    expect(cn(["p-r3", { "text-h2": true, "text-h1": false }])).toBe("p-r3 text-h2");
  });

  test("standard tailwind utilities still work", () => {
    expect(cn("px-4 px-8")).toBe("px-8");
    expect(cn("text-red-500 text-blue-500")).toBe("text-blue-500");
  });
});

describe("createCn — with custom extensions", () => {
  test("createCn() with no arg behaves like the default cn", () => {
    const customCn = createCn();
    expect(customCn("p-r3 p-r5")).toBe("p-r5");
    expect(customCn("text-fg-primary text-fg-muted")).toBe("text-fg-muted");
  });

  test("custom color tokens conflict with built-in semantic colors", () => {
    const customCn = createCn({
      theme: { color: ["brand-primary", "brand-accent"] },
    });
    expect(customCn("bg-primary bg-brand-primary")).toBe("bg-brand-primary");
    expect(customCn("text-fg-muted text-brand-accent")).toBe("text-brand-accent");
  });

  test("custom spacing tokens conflict with built-in r-spacing", () => {
    const customCn = createCn({
      theme: { spacing: ["xtra-tight", "xtra-wide"] },
    });
    expect(customCn("p-r3 p-xtra-wide")).toBe("p-xtra-wide");
    expect(customCn("gap-xtra-tight gap-r1")).toBe("gap-r1");
  });

  test("forgot-to-spread safety: customising one theme key doesn't wipe others", () => {
    // Without our defensive merge, this `cn` would only know about `color`
    // and lose all spacing/text awareness.
    const customCn = createCn({
      theme: { color: ["brand-x"] },
    });
    // Built-in spacing still de-duplicates correctly
    expect(customCn("p-r3 p-r5")).toBe("p-r5");
    // Built-in text scales still de-duplicate correctly
    expect(customCn("text-h1 text-h2")).toBe("text-h2");
    // And the custom color works
    expect(customCn("bg-primary bg-brand-x")).toBe("bg-brand-x");
  });

  test("supports new theme keys the design system doesn't define", () => {
    const customCn = createCn({
      theme: { animate: ["wiggle", "shake"] },
    });
    expect(customCn("animate-wiggle animate-shake")).toBe("animate-shake");
    // Built-ins still work
    expect(customCn("p-r3 p-r5")).toBe("p-r5");
  });

  test("passes through non-theme config (classGroups)", () => {
    const customCn = createCn({
      classGroups: {
        "custom-prose": ["prose-tight", "prose-loose"],
      },
    });
    expect(customCn("prose-tight prose-loose")).toBe("prose-loose");
  });
});

describe("mergeExtension", () => {
  test("returns built-in theme when called with no args", () => {
    const result = mergeExtension();
    expect(result.theme.spacing).toEqual([...tailwindMergeExtension.theme.spacing]);
    expect(result.theme.color).toEqual([...tailwindMergeExtension.theme.color]);
    expect(result.theme.text).toEqual([...tailwindMergeExtension.theme.text]);
  });

  test("concatenates user theme arrays onto built-ins (built-ins first)", () => {
    const result = mergeExtension({
      theme: { color: ["brand-a", "brand-b"] },
    });
    const builtInColorCount = tailwindMergeExtension.theme.color.length;
    expect(result.theme.color.length).toBe(builtInColorCount + 2);
    expect(result.theme.color[0]).toBe("canvas"); // built-in first
    expect(result.theme.color.at(-1)).toBe("brand-b"); // user last
  });

  test("preserves untouched theme keys", () => {
    const result = mergeExtension({
      theme: { color: ["brand-x"] },
    });
    expect(result.theme.spacing).toEqual([...tailwindMergeExtension.theme.spacing]);
    expect(result.theme.text).toEqual([...tailwindMergeExtension.theme.text]);
  });

  test("passes through non-theme keys unchanged", () => {
    const result = mergeExtension({
      classGroups: { foo: ["bar", "baz"] },
      cacheSize: 100,
    });
    expect(result.classGroups).toEqual({ foo: ["bar", "baz"] });
    expect(result.cacheSize).toBe(100);
  });
});

describe("tailwindMergeExtension — immutability", () => {
  test("is frozen at the top level", () => {
    expect(Object.isFrozen(tailwindMergeExtension)).toBe(true);
    expect(Object.isFrozen(tailwindMergeExtension.theme)).toBe(true);
  });

  test("token arrays are frozen", () => {
    expect(Object.isFrozen(tailwindMergeExtension.theme.spacing)).toBe(true);
    expect(Object.isFrozen(tailwindMergeExtension.theme.color)).toBe(true);
    expect(Object.isFrozen(tailwindMergeExtension.theme.text)).toBe(true);
  });
});
