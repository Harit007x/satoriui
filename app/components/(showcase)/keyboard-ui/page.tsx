import KeyboardUI from "@/packages/keyboard/keyboard";
import { ComponentDoc } from "@/components/docs/component-doc";

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="keyboard"
        preview={<KeyboardUI />}
        scale={0.7}
        mobilePreviewImage="/snapshots/keyboard.png"      />    </>
  );
}
