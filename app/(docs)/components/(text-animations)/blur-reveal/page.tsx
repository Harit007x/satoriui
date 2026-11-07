import BlurReveal from "@/packages/blur-reveal/blur-reveal";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import SectionHeadingExample from "@/examples/blur-reveal/section-heading";
import ToggleExample from "@/examples/blur-reveal/toggle";

export const metadata = componentMetadata("blur-reveal");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="blur-reveal"
        examples={[
          {
            file: "section-heading",
            title: "Section heading and subtitle",
            description: "Render it as the heading element with as, and start the subtitle a little later with delay.",
            preview: <SectionHeadingExample />,
          },
          {
            file: "toggle",
            title: "Hide and show again",
            description: "Set trigger to false to blur the text out. Setting it back to true replays the reveal.",
            preview: <ToggleExample />,
          },
        ]}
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
