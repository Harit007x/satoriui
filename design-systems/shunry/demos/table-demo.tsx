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
  { title: "Most onboarding emails fail at the subject line", status: "Published", tone: "tint-success", length: "1,204", panels: 6, when: "2h ago" },
  { title: "Shipping a pricing page in a week", status: "Scheduled", tone: "tint-info", length: "268", panels: 1, when: "14:30" },
  { title: "Three hiring mistakes I keep seeing", status: "Needs review", tone: "tint-warning", length: "842", panels: 4, when: "Tomorrow" },
  { title: "Launch recap, week 12", status: "Failed", tone: "tint-danger", length: "—", panels: 1, when: "2d ago" },
  { title: "What a good cold email does", status: "Published", tone: "tint-success", length: "1,016", panels: 5, when: "3d ago" },
];

/* The header is a sunken band of mono-labels: the one row that is not data.
   Numbers are tabular so columns line up. Rows take a quiet fill on hover and
   a tint when selected. */
export function TableDemo() {
  return (
    <div className="w-full overflow-hidden rounded-card squircle border border-separator bg-surface shadow-(--ds-elev-sm)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10 pl-4">
              <Checkbox aria-label="Select all" />
            </TableHead>
            <TableHead>Post</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Characters</TableHead>
            <TableHead>Parts</TableHead>
            <TableHead className="pr-4 text-right">When</TableHead>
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
