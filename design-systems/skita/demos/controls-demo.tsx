import { Bell, GitMerge, Sparkles } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { ListGroup, ListRow } from "@/components/satori-ui/skita/list-group";

/* Settings read as an inset grouped list: one surface, lines between rows,
   the control trailing. A switch applies the moment it flips. */
export function ControlsDemo() {
  return (
    <div className="grid w-full max-w-lg grid-cols-2 gap-6">
      <div className="grid content-start gap-3">
        <p className="text-3xs font-medium uppercase tracking-wider text-muted-foreground">Board</p>
        <div className="flex items-center gap-2">
          <Checkbox id="done" defaultChecked />
          <Label htmlFor="done">Show done</Label>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="canceled" />
          <Label htmlFor="canceled">Show canceled</Label>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="subtasks" disabled />
          <Label htmlFor="subtasks">Sub-tasks (Pro)</Label>
        </div>
      </div>

      <div className="grid content-start gap-3">
        <p className="text-3xs font-medium uppercase tracking-wider text-muted-foreground">Group by</p>
        <RadioGroup defaultValue="status">
          {[
            ["status", "Status"],
            ["owner", "Owner"],
            ["feature", "Feature"],
          ].map(([value, label]) => (
            <div key={value} className="flex items-center gap-2">
              <RadioGroupItem id={`group-${value}`} value={value} />
              <Label htmlFor={`group-${value}`}>{label}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <ListGroup title="Notifications" className="col-span-2">
        <ListRow
          leading={<Bell />}
          title="Mentions"
          description="When someone tags you in a task."
          trailing={<Switch defaultChecked aria-label="Mentions" />}
        />
        <ListRow
          leading={<GitMerge />}
          title="Merged pull requests"
          trailing={<Switch defaultChecked aria-label="Merged pull requests" />}
        />
        <ListRow
          leading={<Sparkles />}
          title="Agent summaries"
          description="A digest every Monday."
          trailing={<Switch size="sm" aria-label="Agent summaries" />}
        />
      </ListGroup>
    </div>
  );
}
