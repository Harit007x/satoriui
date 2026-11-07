import TypewriterLoop from "@/packages/typewriter-loop/typewriter-loop";

export default function OneColour() {
  return (
    <TypewriterLoop
      words={["Vercel", "Netlify", "Fly.io", "your own box"]}
      color="#10b981"
      interval={2.5}
      className="text-2xl font-medium tracking-tight text-foreground md:text-4xl"
    >
      Deploy on
    </TypewriterLoop>
  );
}
