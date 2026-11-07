import KineticGrid from "@/packages/kinetic-grid/kinetic-grid";

export default function ThemedHero() {
  return (
    <KineticGrid className="h-[360px] rounded-lg bg-background text-foreground">
      <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Built for the way you work</h2>
        <p className="max-w-sm text-[15px] text-muted-foreground">
          The grid draws in your text colour and glows in your primary, in light and dark.
        </p>
      </div>
    </KineticGrid>
  );
}
