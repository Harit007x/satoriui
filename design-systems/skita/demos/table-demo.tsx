import { Circle, CircleCheck, CircleDot } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ROWS = [
  { id: "SKI-112", title: "Onboarding checklist", icon: CircleDot, tone: "text-amber-500", feature: "Activation", tint: "tint-warning", label: "In progress", selected: true },
  { id: "SKI-110", title: "Invite by link", icon: CircleDot, tone: "text-amber-500", feature: "Members", tint: "tint-info", label: "In review" },
  { id: "SKI-108", title: "Retry Stripe webhooks", icon: CircleCheck, tone: "text-primary-ink", feature: "Billing", tint: "tint-success", label: "Done" },
  { id: "SKI-104", title: "Drag to reorder roadmap", icon: Circle, tone: "text-muted-foreground", feature: "Roadmap", tint: "", label: "To do" },
];

/* Headers stay in the foreground at medium weight. Rows sit on a border
   with a half-muted hover; a selected row takes the full muted fill. */
export function TableDemo() {
  return (
    <div className="@container w-full rounded-lg border border-border bg-card px-2">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-8">
              <Checkbox aria-label="Select all" />
            </TableHead>
            <TableHead>Task</TableHead>
            <TableHead className="hidden @md:table-cell">Feature</TableHead>
            <TableHead className="text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map(({ id, title, icon: Icon, tone, feature, tint, label, selected }) => (
            <TableRow key={id} data-state={selected ? "selected" : undefined}>
              <TableCell>
                <Checkbox aria-label={`Select ${id}`} defaultChecked={selected} />
              </TableCell>
              <TableCell>
                <span className="flex min-w-0 items-center gap-2">
                  <Icon className={`size-3.5 shrink-0 ${tone}`} />
                  <span className="text-muted-foreground">{id}</span>
                  <span className="truncate">{title}</span>
                </span>
              </TableCell>
              <TableCell className="hidden text-muted-foreground @md:table-cell">{feature}</TableCell>
              <TableCell className="text-right">
                <Badge variant="outline" className={tint}>
                  {label}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
