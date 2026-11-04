import BeaconBadge from "@/packages/beacon-badge/beacon-badge";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";

export const metadata = componentMetadata("beacon-badge");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="beacon-badge"
        preview={
          <div className="flex flex-col gap-4 items-center">
            <BeaconBadge label="Live Updates" beaconColor="green" />
            <BeaconBadge label="System Alert" beaconColor="red" revealDirection="right" />
            <BeaconBadge label="New Components" beaconColor="purple" />
            <BeaconBadge label="Static Status" beaconColor="white" />
          </div>
        }
        scale={1}
      />
    </>
  );
}
