import ShimmerText from "@/packages/shimmer-text/shimmer-text";

export default function AssistantStatus() {
  return (
    <div className="w-full max-w-md space-y-3">
      <div className="ml-auto w-fit rounded-2xl rounded-br-sm bg-primary px-4 py-2 text-sm text-primary-foreground">
        Which plan should a five-person team pick?
      </div>
      <div className="flex items-center gap-3">
        <span className="size-7 shrink-0 rounded-full bg-muted" aria-hidden="true" />
        <ShimmerText className="text-sm text-muted-foreground" duration={1.2} delay={0}>
          Reading the pricing page…
        </ShimmerText>
      </div>
    </div>
  );
}
