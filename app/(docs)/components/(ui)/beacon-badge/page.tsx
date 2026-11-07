import BeaconBadge from "@/packages/beacon-badge/beacon-badge";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import HeroAnnouncementExample from "@/examples/beacon-badge/hero-announcement";
import StatusListExample from "@/examples/beacon-badge/status-list";

export const metadata = componentMetadata("beacon-badge");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="beacon-badge"
        examples={[
          {
            file: "hero-announcement",
            title: "Above a hero heading",
            description: "The most common place for it: a short announcement that points at what is new, before the headline.",
            preview: <HeroAnnouncementExample />,
          },
          {
            file: "status-list",
            title: "Service status",
            description: "Small, squarer badges as status labels. Only the problems pulse, so a healthy service reads as calm.",
            preview: <StatusListExample />,
          },
        ]}
        preview={
          <div className="flex flex-col gap-4 items-center">
            <BeaconBadge color="#10b981">Live updates</BeaconBadge>
            <BeaconBadge color="#ef4444" revealDirection="right">System alert</BeaconBadge>
            <BeaconBadge color="#a855f7">New components</BeaconBadge>
            <BeaconBadge color="currentColor" pulse={false}>Static status</BeaconBadge>
          </div>
        }
        scale={1}
      />
    </>
  );
}
