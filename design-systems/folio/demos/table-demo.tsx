import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const ROWS = [
  { region: "North America", revenue: "$21.4m", change: "+16%", status: "Ahead", tone: "tint-success" },
  { region: "Europe", revenue: "$14.9m", change: "+11%", status: "On plan", tone: "tint-info" },
  { region: "Asia Pacific", revenue: "$8.7m", change: "+4%", status: "Behind", tone: "tint-warning" },
  { region: "Latin America", revenue: "$3.2m", change: "−2%", status: "Review", tone: "tint-danger" },
];

export function TableDemo() {
  return (
    <Table className="w-full">
      <TableHeader>
        <TableRow>
          <TableHead>Region</TableHead>
          <TableHead className="text-right">Revenue</TableHead>
          <TableHead className="text-right">Change</TableHead>
          <TableHead className="text-right">Against plan</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ROWS.map((r, i) => (
          <TableRow key={r.region} data-state={i === 0 ? "selected" : undefined}>
            <TableCell className="font-medium">{r.region}</TableCell>
            <TableCell className="text-right">{r.revenue}</TableCell>
            <TableCell className="text-right font-mono text-[12.5px]">{r.change}</TableCell>
            <TableCell className="text-right">
              <Badge variant="outline" className={r.tone}>
                {r.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
