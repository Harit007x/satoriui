/**
 * Docs hero: a whole Folio page built from the foundation plus the two
 * extras, so the system can be judged as a composition. A quarterly report
 * rather than a dashboard, because that is what Folio is for. Layout uses
 * container queries, so it responds to the frame it sits in.
 */
import { ArrowRight, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Figure } from "@/components/satori-ui/folio/figure";
import { Masthead } from "@/components/satori-ui/folio/masthead";

const REGIONS = [
  { region: "North America", revenue: "$21.4m", change: "+16%", status: "Ahead", tone: "tint-success" },
  { region: "Europe", revenue: "$14.9m", change: "+11%", status: "On plan", tone: "tint-info" },
  { region: "Asia Pacific", revenue: "$8.7m", change: "+4%", status: "Behind", tone: "tint-warning" },
];

export function DashboardDemo() {
  return (
    <div className="@container w-full">
      <article className="w-full border border-[var(--ds-rule-strong)] bg-background p-6 @2xl:p-10">
        <Masthead
          kicker="Quarterly report · Q3 2026"
          title="A ninth quarter of growth"
          standfirst="Subscriptions carried the quarter. Advertising was flat, costs grew more slowly than revenue, and the margin widened for a third quarter in a row."
          actions={
            <>
              <Button variant="outline" size="sm">
                <Download />
                PDF
              </Button>
              <Button size="sm">Share</Button>
            </>
          }
        />

        <div className="grid gap-6 @xl:grid-cols-3">
          <Figure label="Revenue" value="$48.2m" change="+14%" caption="on Q3 last year" emphasis />
          <Figure label="Subscribers" value="212k" change="+9k" caption="net, after churn" />
          <Figure label="Margin" value="31%" change="+2.1 pts" caption="third rise in a row" />
        </div>

        <div className="mt-10 grid gap-8 @3xl:grid-cols-[1fr_18rem]">
          <section>
            <h2 className="mb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
              Table 1 · Revenue by region
            </h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Region</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                  <TableHead className="hidden text-right @lg:table-cell">Change</TableHead>
                  <TableHead className="text-right">Against plan</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {REGIONS.map((r) => (
                  <TableRow key={r.region}>
                    <TableCell className="font-medium">{r.region}</TableCell>
                    <TableCell className="text-right">{r.revenue}</TableCell>
                    <TableCell className="hidden text-right font-mono text-[12.5px] @lg:table-cell">{r.change}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className={r.tone}>
                        {r.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <p className="mt-3 text-[12.5px] text-muted-foreground">Figures unaudited. Change is on the same quarter last year.</p>
          </section>

          <Card className="gap-4 self-start">
            <CardHeader>
              <CardTitle>What changed</CardTitle>
              <CardDescription>The editor&apos;s note</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 text-[14.5px] leading-relaxed">
              <p>
                The print edition, launched in July, paid for itself in its second month and brought 3,100 new
                subscribers.
              </p>
              <Button variant="link" className="justify-start px-0">
                Read the full note
                <ArrowRight />
              </Button>
            </CardContent>
          </Card>
        </div>
      </article>
    </div>
  );
}
