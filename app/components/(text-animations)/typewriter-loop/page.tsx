import TypewriterLoop from "@/packages/typewriter-loop/typewriter-loop";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";

export const metadata = componentMetadata("typewriter-loop");

export default function Page() {
  return (
    <>
      <ComponentDoc name="typewriter-loop" preview={<TypewriterLoop />} />
    </>
  );
}
