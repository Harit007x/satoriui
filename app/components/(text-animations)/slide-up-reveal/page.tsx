import SlideUpReveal from "@/packages/slide-up-reveal/slide-up-reveal";
import { ComponentDoc } from "@/components/docs/component-doc";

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
        scale={0}      />    </>
  );
}
