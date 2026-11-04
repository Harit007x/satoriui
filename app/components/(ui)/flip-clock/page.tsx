import { ComponentDoc } from "@/components/docs/component-doc";
import FlipClockPreview from "./demo";

export default function Page() {
  return <ComponentDoc name="flip-clock" preview={<FlipClockPreview />} scale={0.9} />;
}
