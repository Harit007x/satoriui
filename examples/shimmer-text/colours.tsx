import ShimmerText from "@/packages/shimmer-text/shimmer-text";

export default function Colours() {
  return (
    <div className="flex flex-col items-center gap-3 text-lg font-medium">
      <ShimmerText className="text-emerald-600 dark:text-emerald-400" delay={0}>
        Deployed to production
      </ShimmerText>
      <ShimmerText className="text-amber-600 dark:text-amber-400" delay={0.4}>
        Waiting for review
      </ShimmerText>
      <ShimmerText className="text-destructive" delay={0.8}>
        Build failed on step 3
      </ShimmerText>
    </div>
  );
}
