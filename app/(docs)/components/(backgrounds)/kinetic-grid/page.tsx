import KineticGrid from "@/packages/kinetic-grid/kinetic-grid";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import ThemedHeroExample from "@/examples/kinetic-grid/themed-hero";
import LightMonochromeExample from "@/examples/kinetic-grid/light-monochrome";

export const metadata = componentMetadata("kinetic-grid");

export default function Page() {
  return (
    <ComponentDoc
      name="kinetic-grid"
      examples={[
        {
          file: "themed-hero",
          title: "Following your theme",
          description: "The grid draws in the current text colour and glows in accentColor, so the grid matches the page in light and dark mode. Switch the theme to see it change.",
          preview: <ThemedHeroExample />,
          innerStretch: true,
          previewClassName: "p-0 sm:p-0",
        },
        {
          file: "light-monochrome",
          title: "Light and monochrome",
          description: "A white field with black lines and a black glow, for a page with no accent colour.",
          preview: <LightMonochromeExample />,
          innerStretch: true,
          previewClassName: "p-0 sm:p-0",
        },
      ]}
      preview={
        <KineticGrid accentColor="#4a9eff" className="h-[440px] rounded-lg bg-[#161618] text-white">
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
