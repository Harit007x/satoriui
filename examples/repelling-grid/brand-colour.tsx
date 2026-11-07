import RepellingGrid from "@/packages/repelling-grid/repelling-grid";

export default function BrandColour() {
  return (
    <RepellingGrid color="#22d3ee" brightness={1.4} className="h-[320px] rounded-lg bg-neutral-950">
      <div className="pointer-events-none flex h-full items-center justify-center">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-cyan-300/80">Signal acquired</p>
      </div>
    </RepellingGrid>
  );
}
