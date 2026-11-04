"use client";

import { useState } from "react";
import { PenLine, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { SegmentedControl } from "@/components/satori-ui/shunry/segmented-control";
import { StatTile } from "@/components/satori-ui/shunry/stat-tile";

type Palette = "default" | "cobalt" | "beacon";

/* Shunry ships swapped: orange acts, purple is identity. `data-swap="off"`
   returns the unswapped pair, and `data-palette` moves the pair and nothing
   else. On a whole app: <html class="ds-shunry" data-palette="cobalt">. */
export function PalettesDemo() {
  const [palette, setPalette] = useState<Palette>("default");
  const [swap, setSwap] = useState(true);

  return (
    <div className="@container flex w-full flex-col gap-5">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <SegmentedControl
          aria-label="Palette"
          value={palette}
          onChange={setPalette}
          options={[
            { value: "default", label: "Shunry" },
            { value: "cobalt", label: "Cobalt" },
            { value: "beacon", label: "Beacon" },
          ]}
        />
        <label className="flex items-center gap-2.5 text-subhead text-muted-foreground">
          <Switch size="sm" checked={swap} onCheckedChange={setSwap} />
          Swap action and brand
        </label>
      </div>

      <div
        className="ds-shunry grid items-center gap-5 rounded-card squircle border border-separator bg-canvas p-5 @xl:grid-cols-[1fr_14rem]"
        data-palette={palette === "default" ? undefined : palette}
        data-swap={swap ? undefined : "off"}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Button>
              <PenLine />
              New post
            </Button>
            <Button variant="outline">Outline</Button>
            <Button variant="link">A link</Button>
            <Badge variant="outline" className="tint-action">
              Selected
            </Badge>
            <Badge variant="outline" className="tint-brand">
              Brand
            </Badge>
          </div>
          <div className="flex items-center gap-3 text-subhead text-muted-foreground">
            <Switch defaultChecked aria-label="Example" className="shrink-0" />
            The switch stays green: status hues never move with the palette.
          </div>
        </div>
        <StatTile label="Followers" value="12,480" caption="Brand carries the one emphasis" icon={<Users />} filled />
      </div>
    </div>
  );
}
