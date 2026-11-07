import RepellingGrid from "@/packages/repelling-grid/repelling-grid";

export default function LightSection() {
  return (
    <RepellingGrid color="#0f172a" brightness={1.8} className="h-[320px] rounded-lg bg-white">
      <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-2 text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">On a light section</h2>
        <p className="text-sm text-neutral-500">Swap the background class and pick a dark colour.</p>
      </div>
    </RepellingGrid>
  );
}
