import ShimmerText from "@/packages/shimmer-text/shimmer-text";
import { ComponentDoc } from "@/components/docs/component-doc";

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="shimmer-text"
        preview={
          <ShimmerText className="text-foreground text-xl">
            Processing prompt to generate result.
          </ShimmerText>
        }
        scale={0}      />    </>
  );
}
