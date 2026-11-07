import KineticGrid from "@/packages/kinetic-grid/kinetic-grid";

export default function LightMonochrome() {
  return (
    <KineticGrid accentColor="#000000" className="h-[320px] rounded-lg bg-white text-neutral-900">
      <div className="pointer-events-none flex h-full items-center justify-center">
        <p className="text-lg font-medium tracking-tight">Black ink on white paper</p>
      </div>
    </KineticGrid>
  );
}
