import CyberpunkButton from "@/packages/cyberpunk-button/cyberpunk-button";

export default function Colours() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <CyberpunkButton size="md">Join the beta</CyberpunkButton>
      <CyberpunkButton color="#007bff" pixelColor="#ffffff" size="md">
        Book a demo
      </CyberpunkButton>
      <CyberpunkButton color="#f03030" pixelColor="#ffffff" size="md">
        Go live
      </CyberpunkButton>
    </div>
  );
}
