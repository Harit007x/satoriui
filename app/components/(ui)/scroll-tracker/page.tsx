import { ScrollTracker } from "@/packages/scroll-tracker/scroll-tracker";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";

export const metadata = componentMetadata("scroll-tracker");

const ScrollTrackerPreview = () => {
  return (
    <div className="p-4 bg-accent w-full text-center rounded-md text-text">
      Scroll this page to see the scroll tracker at the top.
    </div>
  );
};

export default function Page() {
  return (
    <>
      <ScrollTracker />

      <ComponentDoc
        name="scroll-tracker"
        preview={<ScrollTrackerPreview />}
        scale={0.9}
      />
    </>
  );
}
