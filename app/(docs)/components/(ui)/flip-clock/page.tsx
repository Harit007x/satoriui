import { ComponentDoc } from "@/components/docs/component-doc";
import FlipClockPreview from "./demo";
import { componentMetadata } from "@/lib/seo";
import LaunchCountdownExample from "@/examples/flip-clock/launch-countdown";
import VariantsExample from "@/examples/flip-clock/variants";

export const metadata = componentMetadata("flip-clock");

export default function Page() {
  return (
    <ComponentDoc
      name="flip-clock"
      preview={<FlipClockPreview />}
      scale={0.9}
      examples={[
        {
          file: "launch-countdown",
          title: "Countdown to a date",
          description: "Set countdown and a targetDate. The days column appears while at least a day is left.",
          preview: <LaunchCountdownExample />,
        },
        {
          file: "variants",
          title: "Variants",
          description: "The card colours come from your shadcn theme, so they follow light and dark mode.",
          preview: <VariantsExample />,
        },
      ]}
    />
  );
}
