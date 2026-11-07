import ProButton from "@/packages/pro-button/pro-button";

export default function SizesAndColours() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ProButton size="sm">
        Small
      </ProButton>
      <ProButton size="md" color="#059669">
        Medium
      </ProButton>
      <ProButton size="lg" color="#f03030">
        Large
      </ProButton>
    </div>
  );
}
