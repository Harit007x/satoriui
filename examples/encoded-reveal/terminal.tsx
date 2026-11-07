import EncodedReveal from "@/packages/encoded-reveal/encoded-reveal";

const LINES = [
  { text: "Building 214 modules", delay: 0.2 },
  { text: "Uploading to 12 regions", delay: 0.9 },
  { text: "Live at acme.com in 41s", delay: 1.6, className: "text-emerald-400" },
];

export default function Terminal() {
  return (
    <div className="w-full max-w-md rounded-xl border bg-neutral-950 p-5 font-mono text-[13px] leading-6 text-neutral-400">
      <p>
        <span className="text-neutral-600">$</span> deploy --prod
      </p>
      {LINES.map((line) => (
        // EncodedReveal is inline, so each line gets its own block.
        <p key={line.text}>
          <EncodedReveal delay={line.delay} className={line.className}>
            {line.text}
          </EncodedReveal>
        </p>
      ))}
    </div>
  );
}
