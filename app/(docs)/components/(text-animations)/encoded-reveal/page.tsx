import EncodedReveal from "@/packages/encoded-reveal/encoded-reveal";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import StatsExample from "@/examples/encoded-reveal/stats";
import TerminalExample from "@/examples/encoded-reveal/terminal";

export const metadata = componentMetadata("encoded-reveal");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="encoded-reveal"
        examples={[
          {
            file: "stats",
            title: "Figures that decode on scroll",
            description: "inView waits until the row scrolls into view, and a growing delay decodes the figures one after another. It takes the size of the text around it.",
            preview: <StatsExample />,
          },
          {
            file: "terminal",
            title: "Terminal output",
            description: "Staggered delays make each line arrive after the one before, like a command running.",
            preview: <TerminalExample />,
          },
        ]}
        preview={
          <EncodedReveal duration={0.6} className="text-xl text-foreground" inView>
            Access granted
          </EncodedReveal>
        }
        scale={0}
      />
    </>
  );
}
