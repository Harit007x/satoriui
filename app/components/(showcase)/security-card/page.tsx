import SecurityCard from "@/packages/security-card/security-card";
import { ComponentDoc } from "@/components/docs/component-doc";

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="security-card"
        preview={<SecurityCard />}
        scale={0.8}      />    </>
  );
}
