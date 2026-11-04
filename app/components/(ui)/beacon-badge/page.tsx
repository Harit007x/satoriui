import BeaconBadge from "@/packages/beacon-badge/beacon-badge";
import { ComponentDoc } from "@/components/docs/component-doc";

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="beacon-badge"
        preview={
          <div className="flex flex-col gap-4 items-center">
            <BeaconBadge label="Live Updates" beconColor="green" />
            <BeaconBadge label="System Alert" beconColor="red" revealDirection="right" />
            <BeaconBadge label="New Components" beconColor="purple" />
            <BeaconBadge label="Static Status" beconColor="white" />
          </div>
        }
        scale={1}      />    </>
  );
}
