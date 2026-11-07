import FlipClock from "@/packages/flip-clock/flip-clock";

export default function Variants() {
  return (
    <div className="flex flex-col items-center gap-5">
      <FlipClock size="sm" variant="secondary" />
      <FlipClock size="sm" variant="outline" />
      <FlipClock size="sm" variant="muted" />
    </div>
  );
}
