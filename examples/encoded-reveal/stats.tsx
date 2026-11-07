import EncodedReveal from "@/packages/encoded-reveal/encoded-reveal";

const STATS = [
  { value: "99.98%", label: "Uptime this year" },
  { value: "38 ms", label: "Median response" },
  { value: "4.2M", label: "Requests a day" },
];

export default function Stats() {
  return (
    <dl className="grid w-full max-w-xl grid-cols-1 gap-6 text-center sm:grid-cols-3">
      {STATS.map((stat, i) => (
        // The label comes first for screen readers (a dt must precede its dd)
        // and is drawn under the number.
        <div key={stat.label} className="flex flex-col-reverse gap-1">
          <dt className="text-[13px] text-muted-foreground">{stat.label}</dt>
          <dd className="font-mono text-3xl font-semibold tracking-tight text-foreground">
            <EncodedReveal inView delay={i * 0.25} duration={0.8}>
              {stat.value}
            </EncodedReveal>
          </dd>
        </div>
      ))}
    </dl>
  );
}
