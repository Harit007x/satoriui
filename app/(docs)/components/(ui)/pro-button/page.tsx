import ProButton from "@/packages/pro-button/pro-button";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import PricingCardExample from "@/examples/pro-button/pricing-card";
import SizesAndColoursExample from "@/examples/pro-button/sizes-and-colours";

export const metadata = componentMetadata("pro-button");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="pro-button"
        examples={[
          {
            file: "pricing-card",
            title: "In a pricing card",
            description:
              "The call to action of a plan. Add data-pro-button-group to the card, and hovering anywhere on it stops the arrow, turns the pixels into a smile and runs a shimmer across the label.",
            preview: <PricingCardExample />,
          },
          {
            file: "sizes-and-colours",
            title: "Sizes and colours",
            description: "Small (36px), medium (48px, the default) and large (60px), each in a different colour. There is also xs (28px) for dense rows. A size sets the height, radius, text and pixel box together.",
            preview: <SizesAndColoursExample />,
          },
        ]}
        preview={<ProButton size="md">Upgrade to Pro</ProButton>}
        scale={0.9}
      />
    </>
  );
}
