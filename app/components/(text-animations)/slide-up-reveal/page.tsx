import SlideUpReveal from "@/packages/slide-up-reveal/slide-up-reveal";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";

export const metadata = componentMetadata("slide-up-reveal");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="slide-up-reveal"
        preview={
          <SlideUpReveal className="text-foreground text-xl">
            Howwwwwwww youu doin :)
          </SlideUpReveal>
        }
        scale={0}
      />
    </>
  );
}
