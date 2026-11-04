"use client";

import { useState } from "react";
import { CheckCircle2, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { SegmentedControl } from "@/components/satori-ui/cueit/segmented-control";
import { StatTile } from "@/components/satori-ui/cueit/stat-tile";

type Palette = "default" | "cobalt" | "beacon";

/* `data-palette` on the scoped element swaps the action/brand pair and
   nothing else. On a whole app: <html class="ds-cueit" data-palette="cobalt">. */
export function PalettesDemo() {
  const [palette, setPalette] = useState<Palette>("default");

  return (
    <div className="@container flex w-full flex-col gap-5">
      <SegmentedControl
        aria-label="Palette"
        value={palette}
        onChange={setPalette}
        options={[
          { value: "default", label: "Cueit" },
          { value: "cobalt", label: "Cobalt" },
          { value: "beacon", label: "Beacon" },
        ]}
      />

      <div
        className="ds-cueit grid items-center gap-5 rounded-card squircle border border-separator bg-canvas p-5 @xl:grid-cols-[1fr_14rem]"
        data-palette={palette === "default" ? undefined : palette}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Button>
              <Plus />
              New video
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
        <StatTile label="Videos finished" value="34" caption="Brand carries the one emphasis" icon={<CheckCircle2 />} filled />
      </div>
    </div>
  );
}
