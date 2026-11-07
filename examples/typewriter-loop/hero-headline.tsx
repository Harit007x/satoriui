import TypewriterLoop from "@/packages/typewriter-loop/typewriter-loop";

export default function HeroHeadline() {
  return (
    <div className="space-y-4">
      <TypewriterLoop
        words={["considered", "fast", "alive"]}
        className="text-3xl font-medium tracking-tight text-foreground md:text-5xl"
      >
        Interfaces that feel
      </TypewriterLoop>
      <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
        Components with motion that earns its place, ready to drop into a shadcn/ui project.
      </p>
    </div>
  );
}
