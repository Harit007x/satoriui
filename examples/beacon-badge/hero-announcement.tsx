import BeaconBadge from "@/packages/beacon-badge/beacon-badge";

export default function HeroAnnouncement() {
  return (
    <div className="flex max-w-lg flex-col items-center gap-5 text-center">
      <BeaconBadge color="#10b981">Version 2.4: installs twice as fast</BeaconBadge>
      <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Ship the release notes, not the meeting
      </h2>
      <p className="text-[15px] leading-relaxed text-muted-foreground">
        Changelogs your customers read, written from the pull requests you already merged.
      </p>
    </div>
  );
}
