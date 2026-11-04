import KineticGrid from "@/packages/kinetic-grid/kinetic-grid";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";

export const metadata = componentMetadata("kinetic-grid");

export default function Page() {
  return (
    <ComponentDoc
      name="kinetic-grid"
      preview={
        <KineticGrid className="h-[440px] min-h-0 rounded-lg">
          <div className="flex h-full items-center justify-center">
            <p className="text-lg font-medium tracking-tight text-white/70">
              Move the cursor. Click for ripples.
            </p>
          </div>
        </KineticGrid>
      }
      innerStretch
      previewClassName="p-0 sm:p-0"
    />
  );
}
