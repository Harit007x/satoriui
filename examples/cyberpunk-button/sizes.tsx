import CyberpunkButton from "@/packages/cyberpunk-button/cyberpunk-button";

export default function Sizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <CyberpunkButton size="sm">Small</CyberpunkButton>
      <CyberpunkButton size="md">Medium</CyberpunkButton>
      <CyberpunkButton size="lg">Large</CyberpunkButton>
    </div>
  );
}
