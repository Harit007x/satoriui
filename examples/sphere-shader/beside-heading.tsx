import SphereShader from "@/packages/sphere-shader/sphere-shader";

export default function BesideHeading() {
  return (
    <div className="grid w-full items-center gap-6 overflow-hidden rounded-lg bg-black p-8 sm:grid-cols-2">
      <div className="space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">Mission 07</p>
        <h2 className="text-3xl font-semibold tracking-tight text-white">Night side, live</h2>
        <p className="text-[15px] leading-relaxed text-neutral-400">
          Telemetry from the far side, streamed as it lands.
        </p>
      </div>
      <SphereShader fill={0.9} className="h-64" />
    </div>
  );
}
