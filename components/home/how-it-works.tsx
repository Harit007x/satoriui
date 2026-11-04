"use client";

import { useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { Check } from "lucide-react";
import BeaconBadge from "@/packages/beacon-badge/beacon-badge";
import ShimmerText from "@/packages/shimmer-text/shimmer-text";
import { cn } from "@/lib/utils";

type Step = {
  color: string;
  lead: string;
  rest: string;
  visual: ReactNode;
};

const STEPS: Step[] = [
  {
    color: "bg-[#2f6bff] shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)]",
    lead: "Install",
    rest: "with one command, in any shadcn project.",
    visual: <Terminal />,
  },
  {
    color: "bg-[#e2a400] shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)]",
    lead: "Own",
    rest: "every line. The source lands in your repo, not node_modules.",
    visual: <CodeSample />,
  },
  {
    color: "bg-[#1fae63] shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)]",
    lead: "Calm",
    rest: "when asked. Every component honours reduced motion.",
    visual: <ReducedMotionDemo />,
  },
  {
    color: "bg-[#8b5cf6] shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)]",
    lead: "Typed",
    rest: "props with sensible defaults. The first render already looks right.",
    visual: <PropsHint />,
  },
];

export function HowItWorks() {
  return (
    <div className="grid grid-cols-1 border-t border-dashed border-foreground/12 md:grid-cols-2">
      {STEPS.map((step, i) => (
        <div
          key={step.lead}
          className={cn(
            "flex flex-col border-dashed border-foreground/12",
            i > 0 && "border-t md:border-t-0",
            i % 2 === 1 && "md:border-l",
            i > 1 && "md:border-t",
          )}
        >
          <div className="hatch-fill flex h-72 touch-manipulation select-none items-center justify-center p-5 sm:p-8">
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-xl border bg-card shadow-sm">
              {step.visual}
            </div>
          </div>
          <div className="flex items-start gap-4 border-t border-dashed border-foreground/12 px-5 py-6 sm:px-8">
            <span
              className={cn(
                "inline-flex size-10 shrink-0 items-center justify-center rounded-md font-mono text-sm font-medium text-white",
                step.color,
              )}
            >
              {i + 1}
            </span>
            <p className="text-[17px] font-medium leading-snug tracking-tight text-foreground">
              {step.lead} <span className="text-muted-foreground">{step.rest}</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Terminal() {
  return (
    <div className="w-full self-stretch bg-[#0d0d0f] p-5 font-mono text-[12px] leading-[1.8] text-white/70">
      <p>
        <span className="text-white/35">$</span> <span className="text-white">npx shadcn@latest add @satoriui/flip-clock</span>
      </p>
      {["Checking registry.", "Installing dependencies.", "Created 1 file:"].map((line) => (
        <p key={line} className="flex items-center gap-2">
          <Check className="size-3.5 text-[#4ade80]" />
          {line}
        </p>
      ))}
      <p className="pl-5 text-white/45">- components/satori-ui/flip-clock.tsx</p>
      <p className="mt-2 text-white/35">
        Done in 2.1s<span className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-white/60 motion-reduce:animate-none" />
      </p>
    </div>
  );
}

const NL = "\n";

function CodeSample() {
  const k = "text-[var(--tok-k)]";
  return (
    <pre className="w-full self-stretch overflow-hidden bg-code p-5 font-mono text-[12px] leading-[1.8] text-foreground">
      <code>
        <span className={k}>import</span> <span className="text-[var(--tok-t)]">FlipClock</span> <span className={k}>from</span>
        {NL + "  "}
        <span className="text-[var(--tok-s)]">&quot;@/components/satori-ui/flip-clock&quot;</span>;
        {NL + NL}
        <span className={k}>export function</span> <span className="text-[var(--tok-f)]">Launch</span>() {"{"}
        {NL + "  "}
        <span className={k}>return</span> &lt;<span className="text-[var(--tok-t)]">FlipClock</span>{" "}
        <span className="text-[var(--tok-a)]">countdown</span> /&gt;;
        {NL}
        {"}"}
        {NL + NL}
        <span className="text-[var(--tok-c)]">{"// components/satori-ui/flip-clock.tsx is yours to edit."}</span>
      </code>
    </pre>
  );
}

function ReducedMotionDemo() {
  const [reduce, setReduce] = useState(false);
  return (
    <div className="flex w-full flex-col items-center gap-6 px-6">
      <MotionConfig reducedMotion={reduce ? "always" : "never"}>
        <div className="flex flex-col items-center gap-4">
          <BeaconBadge label="Live preview" beaconColor="green" />
          <ShimmerText className="text-xl font-semibold tracking-tight">Generating your report…</ShimmerText>
        </div>
      </MotionConfig>
      <button
        type="button"
        role="switch"
        aria-checked={reduce}
        onClick={() => setReduce((r) => !r)}
        className="inline-flex items-center gap-2.5 rounded-full border bg-background py-1 pl-1 pr-3 font-mono text-[11.5px] text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className={cn("relative h-5 w-9 rounded-full transition-colors", reduce ? "bg-[#1fae63]" : "bg-foreground/15")}>
          <span
            className={cn(
              "absolute top-0.5 size-4 rounded-full bg-white shadow transition-[left] duration-200",
              reduce ? "left-[18px]" : "left-0.5",
            )}
          />
        </span>
        prefers-reduced-motion
      </button>
    </div>
  );
}

function PropsHint() {
  const props = [
    ["countdown", "boolean"],
    ["targetDate", "Date"],
    ["size", '"sm" | "md" | "lg" | "xl"'],
    ["variant", '"default" | "outline" | …'],
    ["reducedMotion", '"user" | "always" | "never"'],
  ];
  return (
    <div className="w-full self-stretch bg-code p-5 font-mono text-[12px]">
      <p className="leading-[1.8]">
        &lt;<span className="text-[var(--tok-t)]">FlipClock</span> <span className="text-[var(--tok-a)]">s</span>
        <span className="ml-px inline-block h-3.5 w-px translate-y-0.5 bg-foreground" />
      </p>
      <div className="ml-14 mt-1 w-[calc(100%-3.5rem)] max-w-[300px] overflow-hidden rounded-md border bg-popover shadow-lg">
        {props.map(([name, type], i) => (
          <div
            key={name}
            className={cn(
              "flex items-center justify-between gap-3 px-2.5 py-1.5",
              i === 2 && "bg-[var(--muted-primary)]",
            )}
          >
            <span className="flex items-center gap-2 text-foreground">
              <span className="inline-flex size-3.5 items-center justify-center rounded-sm bg-[var(--tok-a)]/20 text-[8px] text-[var(--tok-a)]">
                ◆
              </span>
              {name}
            </span>
            <span className="truncate text-[10.5px] text-muted-foreground">{type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
