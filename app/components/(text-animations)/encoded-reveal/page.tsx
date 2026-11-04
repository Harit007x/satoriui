import EncodedReveal from "@/packages/encoded-reveal/encoded-reveal";
import { ComponentDoc } from "@/components/docs/component-doc";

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
        scale={0}      />    </>
  );
}
