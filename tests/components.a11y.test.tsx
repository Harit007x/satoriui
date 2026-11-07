import { describe, expect, test, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import type { ReactElement } from "react";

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

async function expectAccessible(ui: ReactElement) {
  const { container } = render(<main>{ui}</main>);
  expect(await axe(container)).toHaveNoViolations();
  return container;
}

/**
 * Every component renders with no axe violations, in both its full-motion
 * and reduced-motion versions.
 */
// Sphere Shader is left out: it renders through react-three-fiber, which needs
// a real WebGL context that jsdom cannot provide. Its canvas is decorative.
const CASES: [string, (reducedMotion: "never" | "always") => ReactElement][] = [
  ["Beacon Badge", (m) => <BeaconBadge reducedMotion={m}>Live</BeaconBadge>],
  ["Blur Reveal", (m) => <BlurReveal reducedMotion={m}>Hello world</BlurReveal>],
  ["Cyberpunk Button", (m) => <CyberpunkButton reducedMotion={m}>Book a demo</CyberpunkButton>],
  ["Encoded Reveal", (m) => <EncodedReveal reducedMotion={m}>Decrypting</EncodedReveal>],
  ["Flip Clock", (m) => <FlipClock reducedMotion={m} />],
  ["Fluid Shader", (m) => <FluidShader reducedMotion={m} />],
  ["Keyboard UI", (m) => <Keyboard reducedMotion={m} />],
  ["Kinetic Grid", (m) => <KineticGrid reducedMotion={m} />],
  ["Pro Button", (m) => <ProButton reducedMotion={m}>Get started</ProButton>],
  ["Repelling Grid", (m) => <RepellingGrid reducedMotion={m} />],
  ["Shimmer Text", (m) => <ShimmerText reducedMotion={m}>Loading</ShimmerText>],
  ["Slide Up Reveal", (m) => <SlideUpReveal reducedMotion={m}>Slide up</SlideUpReveal>],
  ["Typewriter Loop", (m) => <TypewriterLoop words={["fast", "well"]} reducedMotion={m}>Build</TypewriterLoop>],
];

describe("axe", () => {
  for (const [name, make] of CASES) {
    test(`${name} has no violations`, async () => {
      await expectAccessible(make("never"));
    });
    test(`${name} has no violations with reduced motion`, async () => {
      await expectAccessible(make("always"));
    });
  }

  test("Scroll Tracker has no violations", async () => {
    await expectAccessible(<ScrollTracker />);
  });
});

describe("buttons", () => {
  test("Cyberpunk Button is a named, typed button that forwards clicks", () => {
    const onClick = vi.fn();
    render(<CyberpunkButton onClick={onClick}>Book a demo</CyberpunkButton>);
    const button = screen.getByRole("button", { name: "Book a demo" });
    expect(button.getAttribute("type")).toBe("button");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  test("Cyberpunk Button respects disabled", () => {
    const onClick = vi.fn();
    render(<CyberpunkButton disabled onClick={onClick}>Book a demo</CyberpunkButton>);
    const button = screen.getByRole("button", { name: "Book a demo" }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  test("Pro Button is a named, typed button that forwards clicks", () => {
    const onClick = vi.fn();
    render(<ProButton onClick={onClick}>Get started</ProButton>);
    const button = screen.getByRole("button", { name: "Get started" });
    expect(button.getAttribute("type")).toBe("button");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  test("Pro Button can submit a form", () => {
    render(<ProButton type="submit">Send</ProButton>);
    expect(screen.getByRole("button", { name: "Send" }).getAttribute("type")).toBe("submit");
  });
});

describe("screen reader output", () => {
  test("Flip Clock is a quiet timer, not a live region that speaks every second", async () => {
    render(<FlipClock />);
    // Hidden until the first tick after mount, which reads the visitor's clock.
    const timer = await screen.findByRole("timer");
    expect(timer.getAttribute("aria-live")).toBeNull();
    // One readable time, not every digit of every card.
    expect(timer.textContent).toMatch(/\d{2}:\d{2}:\d{2}/);
    expect(timer.querySelectorAll("[aria-hidden='true']").length).toBeGreaterThan(0);
  });

  test("Encoded Reveal reads the real text while the scramble is hidden", () => {
    render(<EncodedReveal>Decrypting</EncodedReveal>);
    expect(screen.getByText("Decrypting", { selector: ".sr-only" })).toBeTruthy();
  });

  test("Beacon Badge reads its label once, not letter by letter", () => {
    render(<BeaconBadge>Live</BeaconBadge>);
    expect(screen.getByText("Live", { selector: ".sr-only" })).toBeTruthy();
  });

  test("Keyboard UI is one labelled image instead of dozens of keys", () => {
    render(<Keyboard />);
    expect(screen.getByRole("img", { name: "Keyboard" })).toBeTruthy();
  });
});

describe("reduced motion", () => {
  test("Encoded Reveal shows the final text immediately", () => {
    render(<EncodedReveal reducedMotion="always">Decrypting</EncodedReveal>);
    const visible = screen.getAllByText("Decrypting").find((el) => el.getAttribute("aria-hidden") === "true");
    expect(visible).toBeTruthy();
  });

  test("Encoded Reveal scrambles, then settles on the text", () => {
    vi.useFakeTimers();
    try {
      render(<EncodedReveal duration={0.2}>Hi</EncodedReveal>);
      const display = () => document.querySelector("[aria-hidden='true']")?.textContent;
      expect(display()).not.toBe("Hi");
      act(() => vi.advanceTimersByTime(1000));
      expect(display()).toBe("Hi");
    } finally {
      vi.useRealTimers();
    }
  });

  test("Shimmer Text drops the animated gradient", () => {
    const { container } = render(<ShimmerText reducedMotion="always">Loading</ShimmerText>);
    expect(container.innerHTML).not.toContain("background-clip");
  });
});
