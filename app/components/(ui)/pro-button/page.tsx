import ProButton from "@/packages/pro-button/pro-button";
import { ComponentDoc } from "@/components/docs/component-doc";

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="pro-button"
        preview={<ProButton size={"sm"} />}
        scale={0.9}      />    </>
  );
}
