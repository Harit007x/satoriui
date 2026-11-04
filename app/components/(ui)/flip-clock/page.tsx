import { ComponentDoc } from "@/components/docs/component-doc";
import FlipClockPreview from "./demo";
import { componentMetadata } from "@/lib/seo";

export const metadata = componentMetadata("flip-clock");

export default function Page() {
  return <ComponentDoc name="flip-clock" preview={<FlipClockPreview />} scale={0.9} />;
}
