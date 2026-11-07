import ShimmerText from "@/packages/shimmer-text/shimmer-text";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import AssistantStatusExample from "@/examples/shimmer-text/assistant-status";
import ColoursExample from "@/examples/shimmer-text/colours";

export const metadata = componentMetadata("shimmer-text");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="shimmer-text"
        examples={[
          {
            file: "assistant-status",
            title: "Assistant status",
            description: "A loading line while an AI assistant works. Set delay to 0 so the shimmer starts at once.",
            preview: <AssistantStatusExample />,
          },
          {
            file: "colours",
            title: "Colours",
            description: "The highlight is drawn from the text colour, so any text colour shimmers. Set it with a text class.",
            preview: <ColoursExample />,
          },
        ]}
        preview={
          <ShimmerText className="text-foreground text-xl">
            Processing prompt to generate result.
          </ShimmerText>
        }
        scale={0}
      />
    </>
  );
}
