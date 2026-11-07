import SphereShader from "@/packages/sphere-shader/sphere-shader";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import BesideHeadingExample from "@/examples/sphere-shader/beside-heading";

export const metadata = componentMetadata("sphere-shader");

export default function Page() {
  return (
    <ComponentDoc
      name="sphere-shader"
      examples={[
        {
          file: "beside-heading",
          title: "Beside a heading",
          description: "Give it a height and set fill to size the moon inside it.",
          preview: <BesideHeadingExample />,
          innerStretch: true,
        },
      ]}
      preview={<SphereShader className="h-[460px] rounded-lg" />}
      innerStretch
    />
  );
}
