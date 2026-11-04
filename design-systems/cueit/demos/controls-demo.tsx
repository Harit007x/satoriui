import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";

/* A switch applies the moment it flips and is never paired with a Save
   button. It is green: completion, not action. */
export function ControlsDemo() {
  return (
    <div className="grid w-full max-w-lg grid-cols-2 gap-6">
      <div className="grid gap-3">
        <p className="mono-label text-tertiary">Export</p>
        <div className="flex items-center gap-2.5">
          <Checkbox id="captions" defaultChecked />
          <Label htmlFor="captions">Burn in captions</Label>
        </div>
        <div className="flex items-center gap-2.5">
          <Checkbox id="watermark" />
          <Label htmlFor="watermark">Add watermark</Label>
        </div>
        <div className="flex items-center gap-2.5">
          <Checkbox id="hdr" disabled />
          <Label htmlFor="hdr">HDR (Pro plan)</Label>
        </div>
      </div>

      <div className="grid gap-3">
        <p className="mono-label text-tertiary">Resolution</p>
        <RadioGroup defaultValue="1080">
          {[
            ["720", "720p"],
            ["1080", "1080p"],
            ["2160", "4K"],
          ].map(([value, label]) => (
            <div key={value} className="flex items-center gap-2.5">
              <RadioGroupItem id={`res-${value}`} value={value} />
              <Label htmlFor={`res-${value}`}>{label}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <div className="col-span-2 grid gap-3">
        <p className="mono-label text-tertiary">Notifications</p>
        <div className="flex items-center justify-between rounded-tile squircle border border-separator bg-surface px-4 py-3">
          <div>
            <p className="text-callout font-medium">Email me when a render finishes</p>
            <p className="text-subhead text-muted-foreground">Applies immediately.</p>
          </div>
          <Switch defaultChecked aria-label="Email on finish" />
        </div>
        <div className="flex items-center justify-between rounded-tile squircle border border-separator bg-surface px-4 py-3">
          <div>
            <p className="text-callout font-medium">Weekly digest</p>
            <p className="text-subhead text-muted-foreground">Every Monday morning.</p>
          </div>
          <Switch size="sm" aria-label="Weekly digest" />
        </div>
      </div>
    </div>
  );
}
