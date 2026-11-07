import * as React from "react";
import { Activity, Globe, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A strip of short proof points: each a muted line icon, a name and one
 * line, centred in its own column with a hairline between columns. It sits
 * quietly under a hero or between sections, so it backs the page up
 * without competing with it.
 *
 * Written against the block contract only, so it takes the look of
 * whichever design system scopes it. Pass your own `items`; any lucide
 * icon (or an SVG of a real mark) works as the icon.
 */

export type LogoCloudItem = {
  /** A line icon or mark. Leave unset to show the text alone. */
  icon?: React.ReactNode;
  title: string;
  description?: string;
};

const SAMPLE: LogoCloudItem[] = [
  { icon: <Zap />, title: "Lightning Fast", description: "Blazing fast edge performance." },
  { icon: <ShieldCheck />, title: "Secure by Design", description: "Security by design, zero config." },
  { icon: <Activity />, title: "Real-time Sync", description: "Real-time sync across devices." },
  { icon: <Globe />, title: "Global Scale", description: "Instant global deployment." },
];

export type LogoCloud01Props = React.ComponentProps<"section"> & {
  items?: LogoCloudItem[];
};

export function LogoCloud01({ items = SAMPLE, className, ...props }: LogoCloud01Props) {
  return (
    <section className={cn("@container/logos w-full px-6 py-12 @3xl/logos:py-16", className)} {...props}>
      {/* One column on narrow screens (hairlines between rows), two then
          four columns as room allows (hairlines between columns). */}
      <ul className="mx-auto grid max-w-5xl grid-cols-1 @lg/logos:grid-cols-2 @lg/logos:gap-y-6 @3xl/logos:grid-cols-4 @3xl/logos:gap-y-10">
        {items.map((item) => (
          <li
            key={item.title}
            className={cn(
              "flex flex-col items-center px-6 py-6 text-center",
              "not-first:border-t",
              "@lg/logos:not-first:border-t-0 @lg/logos:even:border-l",
              "@3xl/logos:border-l @3xl/logos:[&:nth-child(4n+1)]:border-l-0",
            )}
          >
            {item.icon && (
              <span aria-hidden="true" className="mb-4 text-muted-foreground [&_svg]:size-6 [&_svg]:stroke-[1.5]">
                {item.icon}
              </span>
            )}
            <h3 className="ds-text font-medium text-foreground [--ds-text-size:1rem]">{item.title}</h3>
            {item.description && (
              <p className="ds-small mt-1.5 text-pretty text-muted-foreground">{item.description}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
