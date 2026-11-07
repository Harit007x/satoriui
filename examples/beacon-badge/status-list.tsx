import BeaconBadge from "@/packages/beacon-badge/beacon-badge";

const SERVICES = [
  { name: "API", status: "Operational", color: "#10b981" },
  { name: "Dashboard", status: "Degraded", color: "#eab308" },
  { name: "Webhooks", status: "Outage", color: "#ef4444" },
];

export default function StatusList() {
  return (
    <ul className="w-full max-w-sm divide-y rounded-xl border bg-card">
      {SERVICES.map((s, i) => (
        <li key={s.name} className="flex items-center justify-between px-4 py-3">
          <span className="text-sm font-medium text-foreground">{s.name}</span>
          <BeaconBadge
            color={s.color}
            pulse={s.status !== "Operational"}
            size="sm"
            radius="md"
            revealDirection="left"
            delay={i * 0.1}
          >
            {s.status}
          </BeaconBadge>
        </li>
      ))}
    </ul>
  );
}
