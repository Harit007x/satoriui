import BlurReveal from "@/packages/blur-reveal/blur-reveal";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";

export const metadata = componentMetadata("blur-reveal");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="blur-reveal"
        preview={
          <BlurReveal className="text-foreground text-xl">
            The fog slowly faded away as the wind blew.
          </BlurReveal>
        }
        scale={0}
      />
    </>
  );
}
