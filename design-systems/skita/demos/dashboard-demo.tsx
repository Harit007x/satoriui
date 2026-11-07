/**
 * Docs hero: a whole Skita screen built from the foundation plus the four
 * extras, so the system can be judged as a composition rather than as parts.
 * Layout uses container queries, so it responds to the frame it sits in.
 */
"use client";

import {
  CircleCheck,
  CircleDashed,
  Circle,
  CircleDot,
  GitMerge,
  House,
  Inbox,
  ListTodo,
  NotebookPen,
  Plus,
  Search,
  Sparkles,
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
import { Kbd } from "@/components/ui/kbd";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CascadeLoader } from "@/components/satori-ui/skita/cascade-loader";
import { ListGroup, ListRow } from "@/components/satori-ui/skita/list-group";
import { PageHeader } from "@/components/satori-ui/skita/page-header";
import { StatTile } from "@/components/satori-ui/skita/stat-tile";

const NAV = [
  { label: "Home", icon: House, active: true },
  { label: "Inbox", icon: Inbox, count: 3 },
  { label: "My tasks", icon: ListTodo },
  { label: "Notes", icon: NotebookPen },
];

const PROJECTS = [
  { name: "Skita web", dot: "bg-primary" },
  { name: "Billing service", dot: "bg-sky-500" },
  { name: "Docs site", dot: "bg-amber-500" },
];

/* Status is an icon in a colour, the way the board shows it. Green is
   "done"; amber is the only other hue, for work in progress. */
const TASKS = [
  { id: "SKI-112", title: "Onboarding checklist", icon: CircleDot, tone: "text-amber-500", who: "OL", due: "Today" },
  { id: "SKI-108", title: "Retry Stripe webhooks", icon: CircleCheck, tone: "text-primary-ink", who: "JO", due: "Done" },
  { id: "SKI-104", title: "Drag to reorder roadmap", icon: Circle, tone: "text-muted-foreground", who: "OL", due: "Fri" },
  { id: "SKI-097", title: "Export docs to PDF", icon: CircleDashed, tone: "text-muted-foreground", who: "AL", due: "—" },
];

export function DashboardDemo() {
  return (
    <div className="@container w-full">
      <div className="flex w-full overflow-hidden rounded-xl border border-border bg-sidebar text-sidebar-foreground">
        {/* Sidebar: the canvas the panel sits on. It narrows to an icon rail
            rather than disappearing when there is no room. */}
        <aside className="flex w-12 shrink-0 flex-col items-center gap-4 px-2 py-3 @4xl:w-52 @4xl:items-stretch">
          <div className="flex items-center gap-2 @4xl:px-2">
            <span className="flex size-6 items-center justify-center rounded-md bg-primary font-heading text-xs font-semibold text-primary-foreground">
              S
            </span>
            <span className="hidden font-heading text-xs font-medium @4xl:inline">Skita</span>
          </div>

          <nav className="flex flex-col gap-px">
            {NAV.map(({ label, icon: Icon, active, count }) => (
              <a
                key={label}
                href="#"
                title={label}
                onClick={(e) => e.preventDefault()}
                aria-current={active ? "page" : undefined}
                className={[
                  "flex h-7 items-center justify-center gap-2 rounded-md text-2xs font-medium transition-colors",
                  "w-7 @4xl:w-auto @4xl:justify-start @4xl:px-2",
                  active
                    ? "bg-primary/10 text-primary-ink"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                ].join(" ")}
              >
                <Icon className="size-3.5 shrink-0" />
                <span className="hidden @4xl:inline">{label}</span>
                {count && (
                  <span className="ml-auto hidden rounded-full bg-primary/15 px-1.5 text-3xs font-medium tabular-nums text-primary-ink @4xl:inline">
                    {count}
                  </span>
                )}
              </a>
            ))}
          </nav>

          <div className="hidden flex-col gap-px @4xl:flex">
            <p className="px-2 pb-1 text-3xs font-medium uppercase tracking-wider text-muted-foreground">
              Projects
            </p>
            {PROJECTS.map((p) => (
              <a
                key={p.name}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="flex h-7 items-center gap-2 rounded-md px-2 text-2xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <span className={`size-2 rounded-[3px] ${p.dot}`} />
                {p.name}
              </a>
            ))}
          </div>

          <div className="mt-auto flex items-center gap-2 @4xl:px-2">
            <Avatar className="size-6">
              <AvatarFallback>OL</AvatarFallback>
            </Avatar>
            <span className="hidden min-w-0 @4xl:block">
              <span className="block truncate text-2xs font-semibold">Oskar Lind</span>
              <span className="block truncate text-3xs text-muted-foreground">Unlimited plan</span>
            </span>
          </div>
        </aside>

        {/* The panel: a white sheet inset on the canvas, ringed and barely
            lifted. */}
        <div className="@container/main my-2 mr-2 min-w-0 flex-1 rounded-lg border border-border bg-background shadow-xs">
          <div className="flex h-11 items-center justify-between gap-3 border-b border-border px-4">
            <p className="truncate text-2xs text-muted-foreground">
              Projects <span className="px-1">/</span>
              <span className="text-foreground">Skita web</span>
            </p>
            <Button variant="outline" size="sm" className="text-muted-foreground">
              <Search />
              <span className="hidden @sm/main:inline">Search</span>
              <Kbd className="hidden @sm/main:inline-flex">⌘K</Kbd>
            </Button>
          </div>

          <div className="p-5">
            <PageHeader
              title="Skita web"
              subtitle="Week 45. Three features in flight, one due Friday."
              badge={<Badge>Beta</Badge>}
              actions={
                <Button size="sm">
                  <Plus />
                  New task
                </Button>
              }
            />

            <div className="grid grid-cols-1 gap-3 @sm/main:grid-cols-2 @3xl/main:grid-cols-4">
              <StatTile label="Shipped" value="7" caption="Two more than last week" filled />
              <StatTile label="Open tasks" value="18" caption="Across three features" />
              <StatTile label="In review" value="4" caption="Waiting on a second pair" />
              <StatTile label="Feedback" value="12" caption="Four new since Monday" />
            </div>

            <div className="mt-4 grid gap-4 @3xl/main:grid-cols-3">
              <Card className="gap-0 py-0 @3xl/main:col-span-2">
                <CardHeader className="border-b border-border py-3">
                  <CardTitle>Tasks</CardTitle>
                  <CardDescription>Open first, then by due date.</CardDescription>
                  <CardAction>
                    <Button variant="ghost" size="sm">
                      View board
                    </Button>
                  </CardAction>
                </CardHeader>
                <CardContent className="px-2 pb-1">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Task</TableHead>
                        <TableHead className="hidden @lg/main:table-cell">Owner</TableHead>
                        <TableHead className="text-right">Due</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {TASKS.map(({ id, title, icon: Icon, tone, who, due }) => (
                        <TableRow key={id}>
                          <TableCell>
                            <span className="flex min-w-0 items-center gap-2">
                              <Icon className={`size-3.5 shrink-0 ${tone}`} />
                              <span className="hidden text-muted-foreground @lg/main:inline">{id}</span>
                              <span className="truncate">{title}</span>
                            </span>
                          </TableCell>
                          <TableCell className="hidden @lg/main:table-cell">
                            <Avatar className="size-5">
                              <AvatarFallback className="text-3xs">{who}</AvatarFallback>
                            </Avatar>
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">{due}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <ListGroup title="Agent" footnote="Runs in the background.">
                <ListRow
                  leading={<Sparkles />}
                  title="Release notes"
                  description="From 7 merged PRs"
                  trailing={<CascadeLoader className="size-3.5 text-primary-ink" label="Drafting" />}
                />
                <ListRow
                  leading={<GitMerge />}
                  title="SKI-108 merged"
                  description="Moved to Done"
                />
              </ListGroup>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
