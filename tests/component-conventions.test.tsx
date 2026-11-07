import fs from "node:fs";
import path from "node:path";
import { createRef, type ReactElement, type Ref } from "react";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";

import { getPropsDoc } from "@/lib/component-props";
import { getExportInfo } from "@/lib/registry";
import BeaconBadge from "@/packages/beacon-badge/beacon-badge";
import BlurReveal from "@/packages/blur-reveal/blur-reveal";
import CyberpunkButton from "@/packages/cyberpunk-button/cyberpunk-button";
import EncodedReveal from "@/packages/encoded-reveal/encoded-reveal";
import FlipClock from "@/packages/flip-clock/flip-clock";
import FluidShader from "@/packages/fluid-shader/fluid-shader";
import Keyboard from "@/packages/keyboard/keyboard";
import KineticGrid from "@/packages/kinetic-grid/kinetic-grid";
import ProButton from "@/packages/pro-button/pro-button";
import RepellingGrid from "@/packages/repelling-grid/repelling-grid";
import ScrollTracker from "@/packages/scroll-tracker/scroll-tracker";
import ShimmerText from "@/packages/shimmer-text/shimmer-text";
import SlideUpReveal from "@/packages/slide-up-reveal/slide-up-reveal";
import TypewriterLoop from "@/packages/typewriter-loop/typewriter-loop";

/*
 * The rules every component follows, so that learning one teaches the rest.
 * The full list is in packages/CONVENTIONS.md.
 */

type Root = { id: string; "data-testid": string; ref: Ref<HTMLElement> };

// Sphere Shader is left out: it renders through react-three-fiber, which needs
// a real WebGL context that jsdom cannot provide.
const CASES: [string, (p: Root) => ReactElement][] = [
  ["beacon-badge", (p) => <BeaconBadge {...p} ref={p.ref as Ref<HTMLDivElement>}>Live</BeaconBadge>],
  ["blur-reveal", (p) => <BlurReveal {...p}>Hello world</BlurReveal>],
  ["cyberpunk-button", (p) => <CyberpunkButton {...p} ref={p.ref as Ref<HTMLButtonElement>}>Go</CyberpunkButton>],
  ["encoded-reveal", (p) => <EncodedReveal {...p} ref={p.ref as Ref<HTMLSpanElement>}>Hi</EncodedReveal>],
  ["flip-clock", (p) => <FlipClock {...p} ref={p.ref as Ref<HTMLDivElement>} />],
  ["fluid-shader", (p) => <FluidShader {...p} ref={p.ref as Ref<HTMLDivElement>} />],
  ["keyboard", (p) => <Keyboard {...p} ref={p.ref as Ref<HTMLDivElement>} />],
  ["kinetic-grid", (p) => <KineticGrid {...p} ref={p.ref as Ref<HTMLDivElement>} />],
  ["pro-button", (p) => <ProButton {...p} ref={p.ref as Ref<HTMLButtonElement>}>Go</ProButton>],
  ["repelling-grid", (p) => <RepellingGrid {...p} ref={p.ref as Ref<HTMLDivElement>} />],
  ["scroll-tracker", (p) => <ScrollTracker {...p} ref={p.ref as Ref<HTMLDivElement>} />],
  ["shimmer-text", (p) => <ShimmerText {...p} ref={p.ref as Ref<HTMLSpanElement>}>Loading</ShimmerText>],
  ["slide-up-reveal", (p) => <SlideUpReveal {...p} ref={p.ref as Ref<HTMLSpanElement>}>Slide up</SlideUpReveal>],
  ["typewriter-loop", (p) => <TypewriterLoop {...p} ref={p.ref as Ref<HTMLDivElement>}>Build</TypewriterLoop>],
];

describe.each(CASES)("%s", (name, make) => {
  it("passes id, data-* and ref to its root element", () => {
    const ref = createRef<HTMLElement>();
    const { container } = render(make({ id: "root", "data-testid": name, ref }));
    const root = container.querySelector("#root");
    expect(root).toBeTruthy();
    expect(root?.getAttribute("data-testid")).toBe(name);
    expect(ref.current).toBe(root);
  });
});

const PACKAGES = fs.readdirSync(path.join(process.cwd(), "packages")).filter((name) =>
  fs.existsSync(path.join(process.cwd(), "packages", name, `${name}.tsx`)),
);

// Names that say the same thing a different way from the rest of the library.
const OFF_VOCABULARY: [RegExp, string][] = [
  [/^speed[A-Z]/, "use duration, delay or stagger, in seconds"],
  [/^(label|buttonText|leadText)$/, "pass the content as children"],
  [/^(beacon|button|tracker|static|global)Color$/, "use color, or <part>Color for a second colour"],
  [/Class$/, "end class props in ClassName"],
  [/^on(Start|Complete)$/, "use onAnimationStart and onAnimationComplete"],
];

// Each component carries its own copy of the reduced-motion helper so it stays
// a single file you can paste (the Manual install). The copies must not drift:
// the one in Beacon Badge is the reference.
const reducedMotionBlock = (source: string) => {
  const start = source.indexOf("export type ReducedMotion");
  const hook = source.indexOf("function useShouldReduceMotion", start);
  const end = source.indexOf("\n}\n", hook);
  return start < 0 || hook < 0 || end < 0 ? null : source.slice(start, end + 2);
};

describe("reduced-motion helper", () => {
  const read = (name: string) =>
    fs.readFileSync(path.join(process.cwd(), "packages", name, `${name}.tsx`), "utf8").replace(/\r\n/g, "\n");
  const reference = reducedMotionBlock(read("beacon-badge"));

  it.each(PACKAGES.filter((name) => reducedMotionBlock(read(name)) !== null))("is identical in %s", (name) => {
    expect(reducedMotionBlock(read(name))).toBe(reference);
  });
});

describe.each(PACKAGES)("%s props", (name) => {
  const source = fs.readFileSync(path.join(process.cwd(), "packages", name, `${name}.tsx`), "utf8");

  it("has a default export named after the file", () => {
    const info = getExportInfo(name, source);
    expect(info.isDefault).toBe(true);
  });

  it("uses the shared prop names", () => {
    const doc = getPropsDoc(source, getExportInfo(name, source).identifier);
    const problems = (doc?.props ?? []).flatMap((p) =>
      OFF_VOCABULARY.filter(([pattern]) => pattern.test(p.name)).map(([, fix]) => `${p.name}: ${fix}`),
    );
    expect(problems).toEqual([]);
  });

  it("has a usage example in registry.json that uses real props", () => {
    const registry = JSON.parse(fs.readFileSync(path.join(process.cwd(), "registry.json"), "utf8"));
    const usage: string | undefined = registry.items.find((i: { name: string }) => i.name === name)?.meta?.usage;
    expect(usage, "add meta.usage to the registry item").toBeTruthy();

    const info = getExportInfo(name, source);
    const tag = usage!.match(/^<(\w+)([^>]*)>/);
    expect(tag?.[1]).toBe(info.identifier);

    // Prop names in the opening tag, with quoted and braced values removed.
    const attrs = tag![2].replace(/"[^"]*"/g, '""').replace(/\{[^}]*\}/g, "{}");
    const used = [...attrs.matchAll(/([a-zA-Z][\w-]*)(?==|\s|\/|$)/g)].map((m) => m[1]);
    const known = new Set([...(getPropsDoc(source, info.identifier)?.props ?? []).map((p) => p.name), "className", "style", "id"]);
    expect(used.filter((p) => !known.has(p))).toEqual([]);
  });

  it("accepts the standard element props", () => {
    const doc = getPropsDoc(source, getExportInfo(name, source).identifier);
    // Either it spreads an element's props (listed as inherited), or it is
    // the one exception documented in CONVENTIONS.md.
    expect(doc?.inherits.length).toBeGreaterThan(0);
  });
});
