import FluidRender from "@/packages/fluid-shader/fluid-shader";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";

export const metadata = componentMetadata("fluid-shader");

export default function Page() {
  return (
    <ComponentDoc
      name="fluid-shader"
      preview={
        <div className="h-[440px] w-full overflow-hidden rounded-lg">
          <FluidRender
            color1={[0.086, 0.647, 0.996]}
            color2={[0.278, 0.651, 1.0]}
            backgroundColor={[1.0, 1.0, 1.0]}
            speed={0.6}
            complexity={0.8}
            scale={2.2}
            elevation={0}
            glossiness={53}
          />
        </div>
      }
      innerStretch
    />
  );
}
