import SlideUpReveal from "@/packages/slide-up-reveal/slide-up-reveal";

export default function CharactersFromCentre() {
  return (
    <SlideUpReveal
      split="characters"
      from="center"
      stagger={0.03}
      className="text-5xl font-semibold tracking-tight text-foreground"
      charClassName="pb-[0.15em]"
    >
      Launch week
    </SlideUpReveal>
  );
}
