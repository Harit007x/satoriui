import SphereShader from "@/packages/sphere-shader/sphere-shader";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";

export const metadata = componentMetadata("sphere-shader");

export default function Page() {
  return (
    <ComponentDoc
      name="sphere-shader"
      preview={<SphereShader className="h-[460px] rounded-lg" />}
      innerStretch
    />
  );
}
