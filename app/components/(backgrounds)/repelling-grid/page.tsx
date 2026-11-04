import RepellingGrid from "@/packages/repelling-grid/repelling-grid";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";

export const metadata = componentMetadata("repelling-grid");

export default function Page() {
  return (
    <ComponentDoc
      name="repelling-grid"
      preview={
        <RepellingGrid className="h-[440px] rounded-lg">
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
