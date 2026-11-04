"use client";

import dynamic from "next/dynamic";
import { useRef, type ReactNode } from "react";
import KineticGrid from "@/packages/kinetic-grid/kinetic-grid";
import RepellingGrid from "@/packages/repelling-grid/repelling-grid";
import KeyboardUI from "@/packages/keyboard/keyboard";
import { ScrollTracker } from "@/packages/scroll-tracker/scroll-tracker";
import FlipClock from "@/packages/flip-clock/flip-clock";
import ProButton from "@/packages/pro-button/pro-button";
import CyberpunkButton from "@/packages/cyberpunk-button/cyberpunk-button";
import BeaconBadge from "@/packages/beacon-badge/beacon-badge";
import TypewriterLoop from "@/packages/typewriter-loop/typewriter-loop";
import EncodedReveal from "@/packages/encoded-reveal/encoded-reveal";
import SlideUpReveal from "@/packages/slide-up-reveal/slide-up-reveal";
import BlurReveal from "@/packages/blur-reveal/blur-reveal";
import ShimmerText from "@/packages/shimmer-text/shimmer-text";
import { FitToWidth } from "./scaled-preview";

// WebGL: client only, and only fetched when a preview actually mounts.
const FluidShader = dynamic(() => import("@/packages/fluid-shader/fluid-shader"), { ssr: false });
const SphereShader = dynamic(() => import("@/packages/sphere-shader/sphere-shader"), { ssr: false });

export type Preview = {
  /** Height of the preview well, which gives the masonry its rhythm. */
  height: string;
  /** Dark components sit on a dark well in either theme. */
  dark?: boolean;
  /** One-shot animations get a replay button. */
  replay?: boolean;
  node: ReactNode;
};

function ScrollTrackerPreview() {
  const scroller = useRef<HTMLDivElement>(null);
  return (
    <div className="relative w-full max-w-[300px] overflow-hidden rounded-lg border bg-background shadow-sm">
      <ScrollTracker targetContainer={scroller} thickness={3} />
      <div ref={scroller} className="thin-scrollbar h-48 overflow-y-auto px-4 pb-5 pt-6">
        <p className="eyebrow mb-3">Changelog · scroll me</p>
        {["Beacon Badge", "Shimmer Text", "Cueit design system", "Skita design system", "Remote MCP server", "Reduced-motion support"].map(
          (item, i) => (
            <div key={item} className="border-b py-3 last:border-0">
              <p className="text-[13px] font-medium text-foreground">{item}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">v2.{6 - i} · shipped and documented</p>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

export const PREVIEWS: Record<string, Preview> = {
  "kinetic-grid": {
    height: "h-72",
    dark: true,
    node: (
      <KineticGrid className="h-full min-h-0">
        <div className="flex h-full items-center justify-center font-mono text-xs text-white/50">
          move · click
        </div>
      </KineticGrid>
    ),
  },
  "repelling-grid": {
    height: "h-64",
    dark: true,
    node: (
      <RepellingGrid className="h-full" brightness={1.3}>
        <div className="pointer-events-none flex h-full items-center justify-center font-mono text-xs text-white/50">
          hover · click
        </div>
      </RepellingGrid>
    ),
  },
  keyboard: {
    height: "h-52",
    node: (
      <FitToWidth width={800}>
        <KeyboardUI keyAnimationToggle animatedString="SHIP IT" />
      </FitToWidth>
    ),
  },
  "scroll-tracker": {
    height: "h-72",
    node: <ScrollTrackerPreview />,
  },
  "flip-clock": {
    height: "h-48",
    node: <FlipClock size="sm" />,
  },
  "pro-button": {
    height: "h-44",
    node: (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ProButton text="Upgrade" size="sm" pixelColor="sky" />
        <ProButton text="Go Pro" size="sm" pixelColor="emerald" />
      </div>
    ),
  },
  "cyberpunk-button": {
    height: "h-44",
    node: <CyberpunkButton buttonText="Checkout" buttonColor="lime" size="md" />,
  },
  "beacon-badge": {
    height: "h-48",
    node: (
      <div className="flex flex-col items-center gap-2">
        <BeaconBadge label="All systems normal" beaconColor="green" size="sm" />
        <BeaconBadge label="Deploy in progress" beaconColor="blue" size="sm" />
        <BeaconBadge label="2 incidents" beaconColor="orange" size="sm" />
      </div>
    ),
  },
  "typewriter-loop": {
    height: "h-40",
    node: (
      <TypewriterLoop
        leadText="Ship"
        morphingText={["faster.", "calmer.", "together."]}
        className="text-2xl font-semibold tracking-tight md:text-3xl"
        interval={3200}
      />
    ),
  },
  "encoded-reveal": {
    height: "h-40",
    replay: true,
    node: (
      <EncodedReveal inView once={false} className="font-mono text-xl text-foreground sm:text-2xl">
        ACCESS GRANTED
      </EncodedReveal>
    ),
  },
  "slide-up-reveal": {
    height: "h-40",
    replay: true,
    node: (
      <SlideUpReveal inView once={false} className="text-2xl font-semibold tracking-tight text-foreground">
        Words that arrive one by one
      </SlideUpReveal>
    ),
  },
  "blur-reveal": {
    height: "h-40",
    replay: true,
    node: (
      <BlurReveal inView once={false} className="text-2xl font-semibold tracking-tight text-foreground">
        Out of focus, into view.
      </BlurReveal>
    ),
  },
  "shimmer-text": {
    height: "h-36",
    node: (
      <ShimmerText className="text-2xl font-semibold tracking-tight" duration={2.4}>
        Thinking through it…
      </ShimmerText>
    ),
  },
  "fluid-shader": {
    height: "h-80",
    dark: true,
    node: <FluidShader className="h-full w-full" />,
  },
  "sphere-shader": {
    height: "h-72",
    dark: true,
    node: <SphereShader className="h-full" />,
  },
};
