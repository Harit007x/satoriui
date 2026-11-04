import ProButton from "@/packages/pro-button/pro-button";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";

export const metadata = componentMetadata("pro-button");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="pro-button"
        preview={<ProButton size={"sm"} />}
        scale={0.9}
      />
    </>
  );
}
