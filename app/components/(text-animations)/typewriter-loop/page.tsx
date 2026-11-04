import TypewriterLoop from "@/packages/typewriter-loop/typewriter-loop";
import { ComponentDoc } from "@/components/docs/component-doc";

export default function Page() {
  return (
    <>
      <ComponentDoc name="typewriter-loop" preview={<TypewriterLoop />} />
    </>
  );
}
