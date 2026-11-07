import BlurReveal from "@/packages/blur-reveal/blur-reveal";

export default function SectionHeading() {
  return (
    <div className="max-w-xl space-y-3">
      <BlurReveal as="h2" className="text-3xl font-semibold tracking-tight text-foreground" stagger={0.015}>
        Everything your team needs to ship
      </BlurReveal>
      <BlurReveal className="text-[15px] leading-relaxed text-muted-foreground" delay={0.6} stagger={0.008}>
        One workspace for issues, docs and releases, so nothing lives in a stray tab.
      </BlurReveal>
    </div>
  );
}
