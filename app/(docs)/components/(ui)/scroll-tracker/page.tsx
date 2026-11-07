import { DocsScrollTracker } from "@/components/docs/docs-scroll-tracker";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import ScrollingPanelExample from "@/examples/scroll-tracker/scrolling-panel";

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
      {/* The docs content column, not the window, scrolls on desktop. */}
      <DocsScrollTracker />

      <ComponentDoc
        name="scroll-tracker"

        examples={[

          {

            file: "scrolling-panel",

            title: "Inside a scrolling panel",

            description: "Pass a ref to container to track an element instead of the page. The bar sits in the nearest positioned parent, so wrap the panel in a relative element.",

            preview: <ScrollingPanelExample />,

          },

        ]}
        preview={<ScrollTrackerPreview />}
        scale={0.9}
      />
    </>
  );
}
