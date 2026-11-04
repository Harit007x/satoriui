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
  { title: "Why onboarding emails fail", status: "Finished", tone: "tint-success", length: "0:48", panels: 6, when: "2h ago" },
  { title: "Pricing page teardown", status: "Rendering", tone: "tint-info", length: "1:12", panels: 8, when: "Just now" },
  { title: "Three hiring mistakes", status: "Needs brief", tone: "tint-warning", length: "0:36", panels: 0, when: "Yesterday" },
  { title: "Launch recap, week 12", status: "Failed", tone: "tint-danger", length: "—", panels: 5, when: "2d ago" },
  { title: "What a good cold email does", status: "Finished", tone: "tint-success", length: "0:54", panels: 7, when: "3d ago" },
];

/* Headers are mono-label: data about the content. Numbers are tabular so
   columns line up. Rows take a quiet fill on hover and a tint when selected. */
export function TableDemo() {
  return (
    <div className="w-full overflow-hidden rounded-card squircle border border-separator bg-surface shadow-(--ds-elev-sm)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10 pl-4">
              <Checkbox aria-label="Select all" />
            </TableHead>
            <TableHead>Video</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Length</TableHead>
            <TableHead>Panels</TableHead>
            <TableHead className="pr-4 text-right">Created</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map((row, i) => (
            <TableRow key={row.title} data-state={i === 1 ? "selected" : undefined}>
              <TableCell className="pl-4">
                <Checkbox aria-label={`Select ${row.title}`} defaultChecked={i === 1} />
              </TableCell>
              <TableCell className="font-medium">{row.title}</TableCell>
              <TableCell>
                <Badge variant="outline" className={row.tone}>
                  {row.status}
                </Badge>
              </TableCell>
              <TableCell className="mono-value text-muted-foreground">{row.length}</TableCell>
              <TableCell className="mono-value text-muted-foreground">{row.panels || "—"}</TableCell>
              <TableCell className="mono-value pr-4 text-right text-tertiary">{row.when}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
