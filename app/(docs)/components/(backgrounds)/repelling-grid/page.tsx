import RepellingGrid from "@/packages/repelling-grid/repelling-grid";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import LightSectionExample from "@/examples/repelling-grid/light-section";
import BrandColourExample from "@/examples/repelling-grid/brand-colour";

export const metadata = componentMetadata("repelling-grid");

export default function Page() {
  return (
    <ComponentDoc
      name="repelling-grid"
      examples={[
        {
          file: "light-section",
          title: "On a light section",
          description: "Give it a light background class and a dark colour, and raise brightness a little.",
          preview: <LightSectionExample />,
          innerStretch: true,
        },
        {
          file: "brand-colour",
          title: "In a brand colour",
          description: "Any CSS colour works for the dots and lines, including a theme variable.",
          preview: <BrandColourExample />,
          innerStretch: true,
        },
      ]}
      preview={
        <RepellingGrid className="h-[440px] rounded-lg bg-black text-white">
          <div className="flex h-full items-center justify-center">
            <p className="text-lg font-medium tracking-tight text-white/70">
              Move the cursor. Click for ripples.
            </p>
          </div>
        </RepellingGrid>
      }
      innerStretch
    />
  );
}
