import Keyboard from "@/packages/keyboard/keyboard";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import TypingExample from "@/examples/keyboard/typing";

export const metadata = componentMetadata("keyboard");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="keyboard"
        examples={[
          {
            file: "typing",
            title: "Typing a word",
            description: "Pass text and the keyboard types it by itself, on a loop.",
            preview: <TypingExample />,
            scale: 0.6,
          },
        ]}
        preview={<Keyboard />}
        scale={0.7}
        mobilePreviewImage="/snapshots/keyboard.png"
      />
    </>
  );
}
