import ProButton from "@/packages/pro-button/pro-button";

export default function PricingCard() {
  return (
    // data-pro-button-group: hovering anywhere on the card wakes the button.
    <div data-pro-button-group className="w-full max-w-xs space-y-5 rounded-2xl border bg-card p-6 shadow-sm">
      <div className="space-y-1">
        <p className="text-sm font-medium text-muted-foreground">Team</p>
        <p className="text-4xl font-semibold tracking-tight text-foreground">
          $24<span className="text-base font-normal text-muted-foreground"> / seat / month</span>
        </p>
      </div>
      <ul className="space-y-2 text-sm text-muted-foreground">
        <li>Unlimited projects</li>
        <li>Shared design tokens</li>
        <li>Priority support</li>
      </ul>
      <ProButton color="#059669" size="md">
        Start free trial
      </ProButton>
    </div>
  );
}
