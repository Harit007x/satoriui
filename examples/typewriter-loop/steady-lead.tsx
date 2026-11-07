import TypewriterLoop from "@/packages/typewriter-loop/typewriter-loop";

export default function SteadyLead() {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <TypewriterLoop
        words={["startups", "agencies", "solo makers"]}
        fluidWidth={false}
        className="text-2xl font-medium tracking-tight text-foreground md:text-4xl"
      >
        Built for
      </TypewriterLoop>
      <p className="text-[13px] text-muted-foreground">Centred, and the lead text still holds still.</p>
    </div>
  );
}
