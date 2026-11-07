import CyberpunkButton from "@/packages/cyberpunk-button/cyberpunk-button";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import ColoursExample from "@/examples/cyberpunk-button/colours";
import SizesExample from "@/examples/cyberpunk-button/sizes";

export const metadata = componentMetadata("cyberpunk-button");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="cyberpunk-button"
        examples={[
          {
            file: "colours",
            title: "Colours",
            description: "Any colour for the box. On a dark box, set pixelColor to a light colour so the arrow stays visible.",
            preview: <ColoursExample />,
          },
          {
            file: "sizes",
            title: "Sizes",
            description: "Small (36px), medium (48px, the default) and large (60px), the same steps as Pro Button. There is also xs (28px). Each size sets the height, text and pixel grid together.",
            preview: <SizesExample />,
          },
        ]}
        preview={<CyberpunkButton color="#007bff" pixelColor="#ffffff" size="md">Book a demo</CyberpunkButton>}
        scale={0.9}
      />
    </>
  );
}
