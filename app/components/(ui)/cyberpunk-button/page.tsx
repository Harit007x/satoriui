import CyberpunkButton from "@/packages/cyberpunk-button/cyberpunk-button";
import { ComponentDoc } from "@/components/docs/component-doc";

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="cyberpunk-button"
        preview={<CyberpunkButton buttonColor="sky" pixelColor="white" />}
        scale={0.9}      />    </>
  );
}
