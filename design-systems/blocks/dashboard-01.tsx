import * as React from "react";
import {
  ArrowRight,
  Bell,
  CreditCard,
  FileText,
  FlaskConical,
  LayoutDashboard,
  Plus,
  Search,
  Server,
  Settings,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { AppShell, PageTitle, type AppShellNavItem } from "./app-shell";

/**
 * A SaaS overview screen: four KPIs, recent invoices and the plan.
 *
 * Written against the block contract only, so it is a Cueit screen inside
 * `.ds-cueit` and a Skita screen inside `.ds-skita`, with no change to the
 * markup. Replace the sample data with your own.
 */

const NAV: AppShellNavItem[] = [
  { label: "Overview", icon: LayoutDashboard, href: "#", current: true },
  { label: "Customers", icon: Users, href: "#" },
  { label: "Invoices", icon: FileText, href: "#", count: 3 },
  { label: "Billing", icon: CreditCard, href: "#" },
  { label: "Settings", icon: Settings, href: "#" },
];

const STATS = [
  { label: "Revenue", value: "$48,210", caption: "Up 12% on October" },
  { label: "Customers", value: "1,284", caption: "86 joined this month" },
  { label: "Churn", value: "1.9%", caption: "Down from 2.4%" },
  { label: "Open tickets", value: "7", caption: "Two waiting over a day" },
];

type InvoiceStatus = "Paid" | "Pending" | "Overdue" | "Refunded";

const TONE: Record<InvoiceStatus, string> = {
  Paid: "tint-success",
  Pending: "tint-info",
  Overdue: "tint-warning",
  Refunded: "tint-danger",
};

const INVOICES: { id: string; customer: string; status: InvoiceStatus; amount: string; date: string }[] = [
  { id: "INV-2041", customer: "Kettle & Fern", status: "Paid", amount: "$2,400.00", date: "Nov 4" },
  { id: "INV-2040", customer: "Fieldnote", status: "Pending", amount: "$860.00", date: "Nov 3" },
  { id: "INV-2039", customer: "Harbor & Co", status: "Overdue", amount: "$1,120.00", date: "Oct 28" },
  { id: "INV-2038", customer: "Quill Studio", status: "Refunded", amount: "$240.00", date: "Oct 26" },
];

export function Dashboard01({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <AppShell
      brand="Duebird"
      nav={NAV}
      secondary={{
        label: "Workspaces",
        items: [
          { label: "Production", icon: Server, href: "#" },
          { label: "Staging", icon: FlaskConical, href: "#" },
        ],
      }}
      user={{ name: "Tomás Ruiz", detail: "tomas@duebird.app", initials: "TR" }}
      topbar={
        <>
          <label className="relative flex w-full max-w-60 items-center">
            <span className="sr-only">Search</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-2.5 size-3.5 text-muted-foreground"
            />
            <Input type="search" placeholder="Search" className="h-8 pl-8" />
          </label>
          <Button variant="ghost" size="icon-sm" aria-label="Notifications">
            <Bell />
          </Button>
        </>
      }
      className={className}
      {...props}
    >
      <PageTitle
        title="Overview"
        subtitle="November so far, compared with October."
        actions={
          <>
            <Button variant="outline" size="sm">
              Export
            </Button>
            <Button size="sm">
              <Plus />
              New invoice
            </Button>
          </>
        }
      />

      {/* One emphasised tile per row: the first, because revenue is the point. */}
      <div className="grid grid-cols-1 gap-3 @md/main:grid-cols-2 @3xl/main:grid-cols-4">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={cn("flex flex-col gap-3 p-5", i === 0 ? "ds-tile-emphasis" : "ds-tile")}
          >
            <p className="ds-label">{stat.label}</p>
            <div>
              <p className="ds-stat">{stat.value}</p>
              <p className="ds-small mt-1 text-muted-foreground">{stat.caption}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 @3xl/main:grid-cols-3">
        <Card className="gap-0 py-0 @3xl/main:col-span-2">
          <CardHeader className="border-b py-4">
            <CardTitle>Recent invoices</CardTitle>
            <CardDescription>The latest four, newest first.</CardDescription>
            <CardAction>
              <Button variant="outline" size="sm">
                All invoices
                <ArrowRight />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="px-2 pb-2">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden @lg/main:table-cell">Invoice</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {INVOICES.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-medium">
                      {row.customer}
                      <span className="ds-meta block @lg/main:hidden">{row.date}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={TONE[row.status]}>
                        {row.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="ds-meta hidden @lg/main:table-cell">{row.id}</TableCell>
                    <TableCell className="text-right tabular-nums">{row.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="gap-4">
          <CardHeader>
            <CardTitle>Growth plan</CardTitle>
            <CardDescription>Renews on December 4.</CardDescription>
            <CardAction>
              <Badge variant="outline" className="tint-success">
                Active
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="ds-label">Seats</span>
                <span className="ds-meta">18 / 25</span>
              </div>
              <Progress value={72} aria-label="Seats used" />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="ds-label">API calls</span>
                <span className="ds-meta">412k / 1M</span>
              </div>
              <Progress value={41} aria-label="API calls used" />
            </div>
            <p className="ds-small text-muted-foreground">
              Need more room?{" "}
              <a href="#" className="ds-link">
                Compare plans
              </a>
            </p>
            <Button variant="outline" className="w-full">
              <CreditCard />
              Manage billing
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
