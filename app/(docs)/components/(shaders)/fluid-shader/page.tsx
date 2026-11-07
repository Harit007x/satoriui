import FluidShader from "@/packages/fluid-shader/fluid-shader";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import DarkLiquidExample from "@/examples/fluid-shader/dark-liquid";
import CalmExample from "@/examples/fluid-shader/calm";

export const metadata = componentMetadata("fluid-shader");

export default function Page() {
  return (
    <ComponentDoc
      name="fluid-shader"
      examples={[
        {
          file: "dark-liquid",
          title: "Dark and glossy",
          description: "Raise elevation to give the surface relief, and glossiness to sharpen the highlight. Set backgroundColor to the colour of the section behind it.",
          preview: <DarkLiquidExample />,
          innerStretch: true,
        },
        {
          file: "calm",
          title: "Slow and soft",
          description: "Lower speed and complexity for a background that moves without asking for attention.",
          preview: <CalmExample />,
          innerStretch: true,
        },
      ]}
      preview={<FluidShader className="h-[440px] w-full overflow-hidden rounded-lg" />}
      innerStretch
    />
  );
}
