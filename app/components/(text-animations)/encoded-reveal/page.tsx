import EncodedReveal from "@/packages/encoded-reveal/encoded-reveal";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";

export const metadata = componentMetadata("encoded-reveal");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="encoded-reveal"
        preview={
          <EncodedReveal speed={10} className="text-xl text-foreground" inView>
            Be mysterious - Be awesome
          </EncodedReveal>
        }
        scale={0}
      />
    </>
  );
}
