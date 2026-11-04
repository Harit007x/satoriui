import { Bell, CalendarClock } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { ListGroup, ListRow } from "@/components/satori-ui/shunry/list-group";

/* A switch applies the moment it flips and is never paired with a Save
   button. It is green: completion, not action. Settings sit in an inset
   grouped list, hairlines between rows only. */
export function ControlsDemo() {
  return (
    <div className="@container grid w-full max-w-lg gap-6">
      <div className="grid grid-cols-2 gap-6">
        <div className="grid content-start gap-3">
          <p className="mono-label text-tertiary">Sources</p>
          <div className="flex items-center gap-2.5">
            <Checkbox id="signals" defaultChecked />
            <Label htmlFor="signals">Saved signals</Label>
          </div>
          <div className="flex items-center gap-2.5">
            <Checkbox id="creators" />
            <Label htmlFor="creators">Creators you follow</Label>
          </div>
          <div className="flex items-center gap-2.5">
            <Checkbox id="trends" disabled />
            <Label htmlFor="trends">Trending (Pro plan)</Label>
          </div>
        </div>

        <div className="grid content-start gap-3">
          <p className="mono-label text-tertiary">Format</p>
          <RadioGroup defaultValue="thread">
            {[
              ["post", "Single post"],
              ["thread", "Thread"],
              ["poll", "Poll"],
            ].map(([value, label]) => (
              <div key={value} className="flex items-center gap-2.5">
                <RadioGroupItem id={`fmt-${value}`} value={value} />
                <Label htmlFor={`fmt-${value}`}>{label}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </div>

      <ListGroup title="Notifications" footnote="Changes apply immediately.">
        <ListRow
          leading={<Bell />}
          title="Drafts ready for review"
          description="When a worker finishes a run"
          trailing={<Switch defaultChecked aria-label="Drafts ready for review" />}
        />
        <ListRow
          leading={<CalendarClock />}
          title="Weekly digest"
          description="Every Monday morning"
          trailing={<Switch size="sm" aria-label="Weekly digest" />}
        />
      </ListGroup>
    </div>
  );
}
