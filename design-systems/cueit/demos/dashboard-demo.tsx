/**
 * Docs hero: a whole screen built from the foundation plus the three Cueit
 * extras, so the system can be judged as a composition rather than as parts.
 * Layout uses container queries, so it responds to the frame it sits in.
 */
"use client";

import {
  ArrowRight,
  Bell,
  CheckCircle2,
  CreditCard,
  Film,
  FolderOpen,
  LayoutDashboard,
  Plus,
  Search,
  Timer,
  TriangleAlert,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { PageHeader } from "@/components/satori-ui/cueit/page-header";
import { StatTile } from "@/components/satori-ui/cueit/stat-tile";

const NAV = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "My renders", icon: Film },
  { label: "Assets", icon: FolderOpen },
  { label: "Billing", icon: CreditCard },
];

const RENDERS = [
  { title: "Why onboarding emails fail", status: "Finished", tone: "tint-success", length: "0:48", when: "2h ago" },
  { title: "Pricing page teardown", status: "Rendering", tone: "tint-info", length: "1:12", when: "Just now" },
  { title: "Three hiring mistakes", status: "Needs brief", tone: "tint-warning", length: "0:36", when: "Yesterday" },
  { title: "Launch recap, week 12", status: "Failed", tone: "tint-danger", length: "—", when: "2d ago" },
];

export function DashboardDemo() {
  return (
    <div className="@container w-full">
      <div className="flex w-full overflow-hidden rounded-card squircle border border-separator bg-canvas shadow-(--ds-elev-sm)">
        {/* Sidebar: chrome, so it takes the regular material. It narrows to an
            icon rail rather than disappearing when there is no room. */}
        <aside className="material flex w-14 shrink-0 flex-col items-center border-r border-separator py-3 @4xl:w-52 @4xl:items-stretch @4xl:px-3">
          <div className="mb-5 flex items-center gap-2 @4xl:px-2">
            <span className="flex size-7 items-center justify-center rounded-control squircle bg-brand text-footnote font-bold text-on-brand">
              C
            </span>
            <span className="hidden text-headline @4xl:inline">Cueit</span>
          </div>
          <nav className="flex flex-col gap-0.5">
            {NAV.map(({ label, icon: Icon, active }) => (
              <a
                key={label}
                href="#"
                title={label}
                onClick={(e) => e.preventDefault()}
                aria-current={active ? "page" : undefined}
                className={[
                  "flex h-8 items-center justify-center gap-2.5 rounded-control border text-subhead transition-colors duration-(--ds-dur-hover)",
                  "w-8 @4xl:w-auto @4xl:justify-start @4xl:px-2.5",
                  active
                    ? "border-nav-selected-border bg-nav-selected font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:bg-fill-quiet hover:text-foreground",
                ].join(" ")}
              >
                <Icon className="size-4 shrink-0" />
                <span className="hidden @4xl:inline">{label}</span>
              </a>
            ))}
          </nav>
          <div className="mt-auto flex items-center gap-2.5 @4xl:px-2 @4xl:py-1.5">
            <Avatar className="size-7">
              <AvatarFallback>ID</AvatarFallback>
            </Avatar>
            <div className="hidden min-w-0 @4xl:block">
              <p className="truncate text-subhead font-medium">Inês Duarte</p>
              <p className="mono-value truncate text-tertiary">ines@studio.co</p>
            </div>
          </div>
        </aside>

        <div className="@container/main min-w-0 flex-1">
          {/* Top bar */}
          <div className="material flex h-12 items-center justify-between gap-3 border-b border-separator px-4">
            <div className="flex h-7 w-full max-w-48 items-center gap-2 rounded-pill border border-separator-strong bg-surface px-2.5 text-footnote text-tertiary">
              <Search className="size-3.5" />
              Search
            </div>
            <Button variant="ghost" size="icon-sm" aria-label="Notifications">
              <Bell />
            </Button>
          </div>

          <div className="p-5">
            <PageHeader
              title="Dashboard"
              subtitle="Rendering “Pricing page teardown”."
              actions={
                <Button>
                  <Plus />
                  New video
                </Button>
              }
            />

            <div className="grid grid-cols-1 gap-3 @sm/main:grid-cols-2 @3xl/main:grid-cols-4">
              <StatTile label="Videos finished" value="34" caption="6 in the last 7 days" icon={<CheckCircle2 />} filled />
              <StatTile label="Runtime produced" value="1h 12m" caption="Ready to publish" icon={<Film />} />
              <StatTile label="In progress" value="1" caption="Rendering right now" icon={<Timer />} />
              <StatTile label="Waiting on you" value="2" caption="To brief or retry" icon={<TriangleAlert />} />
            </div>

            <div className="mt-4 grid gap-4 @3xl/main:grid-cols-3">
              <Card className="gap-0 py-0 @3xl/main:col-span-2">
                <CardHeader className="border-b border-separator py-4">
                  <CardTitle>Recent renders</CardTitle>
                  <CardDescription>Your latest four, newest first.</CardDescription>
                  <CardAction>
                    <Button variant="outline" size="sm">
                      All renders
                      <ArrowRight />
                    </Button>
                  </CardAction>
                </CardHeader>
                <CardContent className="px-2 pb-2">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Video</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="hidden @lg/main:table-cell">Length</TableHead>
                        <TableHead className="text-right">Created</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {RENDERS.map((row) => (
                        <TableRow key={row.title}>
                          <TableCell className="max-w-44 truncate font-medium">{row.title}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={row.tone}>
                              {row.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="mono-value hidden text-muted-foreground @lg/main:table-cell">
                            {row.length}
                          </TableCell>
                          <TableCell className="mono-value text-right text-tertiary">{row.when}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="gap-4">
                <CardHeader>
                  <CardTitle>Creator</CardTitle>
                  <CardDescription>Renews on June 4.</CardDescription>
                  <CardAction>
                    <Badge variant="outline" className="tint-success">
                      Active
                    </Badge>
                  </CardAction>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="mono-label text-tertiary">Credits</span>
                      <span className="mono-value">140 / 200</span>
                    </div>
                    <Progress value={30} aria-label="Plan credits used" />
                    <p className="text-footnote text-muted-foreground">
                      Resets Jun 4.{" "}
                      <a href="#" onClick={(e) => e.preventDefault()} className="font-medium text-action">
                        See where they went
                      </a>
                    </p>
                  </div>
                  <Button variant="outline" className="w-full">
                    <CreditCard />
                    Manage billing
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
