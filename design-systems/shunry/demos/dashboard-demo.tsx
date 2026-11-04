/**
 * Docs hero: a whole screen built from the foundation plus the Shunry extras,
 * so the system can be judged as a composition rather than as parts. The
 * sidebar and top bar share the deepest warm ground and read as one frame;
 * the canvas sits a step up, and only the cards are white. Layout uses
 * container queries, so it responds to the frame it sits in.
 */
"use client";

import {
  ArrowRight,
  BarChart2,
  Bell,
  Bot,
  CalendarDays,
  Flame,
  LayoutDashboard,
  Link2,
  PenLine,
  Radar,
  Search,
  Users,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CascadeLoader } from "@/components/satori-ui/shunry/cascade-loader";
import { ListGroup, ListRow } from "@/components/satori-ui/shunry/list-group";
import { PageHeader } from "@/components/satori-ui/shunry/page-header";
import { StatTile } from "@/components/satori-ui/shunry/stat-tile";

const NAV = [
  {
    group: "Home",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, active: true },
      { label: "Workers", icon: Bot },
      { label: "Queue", icon: CalendarDays },
      { label: "Analytics", icon: BarChart2 },
    ],
  },
  {
    group: "Network",
    items: [
      { label: "Signals", icon: Radar },
      { label: "Accounts", icon: Link2 },
    ],
  },
];

const QUEUE = [
  { post: "Most onboarding emails fail at the subject line", status: "Published", tone: "tint-success", kind: "Thread · 6", when: "09:12" },
  { post: "What I learned shipping a pricing page in a week", status: "Scheduled", tone: "tint-info", kind: "Post", when: "14:30" },
  { post: "Three hiring mistakes I keep seeing", status: "Needs review", tone: "tint-warning", kind: "Thread · 4", when: "Tomorrow" },
  { post: "Launch recap, week 12", status: "Failed", tone: "tint-danger", kind: "Post", when: "—" },
];

export function DashboardDemo() {
  return (
    <div className="@container w-full">
      <div className="flex w-full overflow-hidden rounded-card squircle border border-separator bg-canvas shadow-(--ds-elev-sm)">
        {/* Sidebar: the deepest ground, opaque. It narrows to an icon rail
            rather than disappearing when there is no room. */}
        <aside className="flex w-14 shrink-0 flex-col items-center border-r border-separator bg-sidebar py-3 @4xl:w-56 @4xl:items-stretch @4xl:px-3">
          <div className="mb-5 flex items-center gap-2 @4xl:px-2">
            <span className="flex size-7 items-center justify-center rounded-control squircle bg-brand text-footnote font-bold text-on-brand">
              S
            </span>
            <span className="hidden text-headline @4xl:inline">Shunry</span>
          </div>
          <nav className="flex flex-col gap-4">
            {NAV.map(({ group, items }) => (
              <div key={group} className="flex flex-col gap-0.5">
                <p className="mono-label mb-1 hidden px-3 text-tertiary @4xl:block">{group}</p>
                {items.map(({ label, icon: Icon, active }) => (
                  <a
                    key={label}
                    href="#"
                    title={label}
                    onClick={(e) => e.preventDefault()}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "flex items-center justify-center rounded-tile squircle text-callout transition-[background-color,color] duration-(--ds-dur-hover) [&_svg]:size-[18px] [&_svg]:shrink-0",
                      "size-[34px] @4xl:h-[34px] @4xl:w-full @4xl:justify-start @4xl:gap-2.5 @4xl:px-3",
                      active
                        ? "bg-nav-selected font-semibold text-foreground"
                        : "font-medium text-muted-foreground hover:bg-fill-quiet hover:text-foreground",
                    ].join(" ")}
                  >
                    <Icon />
                    <span className="hidden @4xl:inline">{label}</span>
                  </a>
                ))}
              </div>
            ))}
          </nav>
          <div className="mt-auto flex items-center gap-2.5 @4xl:px-2 @4xl:py-1.5">
            <Avatar className="size-7">
              <AvatarFallback>AR</AvatarFallback>
            </Avatar>
            <div className="hidden min-w-0 @4xl:block">
              <p className="truncate text-subhead font-medium">Ana Ruiz</p>
              <p className="mono-value truncate text-tertiary">@anaruiz</p>
            </div>
          </div>
        </aside>

        <div className="@container/main min-w-0 flex-1">
          {/* Top bar: the same ground as the sidebar, so the two are one frame. */}
          <div className="flex h-[52px] items-center justify-between gap-3 border-b border-separator bg-sidebar px-4">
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
              subtitle="Where everything stands today."
              badge={
                <Badge variant="outline" className="tint-action">
                  Beta
                </Badge>
              }
              actions={
                <Button>
                  <PenLine />
                  New post
                </Button>
              }
            />

            <div className="grid grid-cols-1 gap-3 @sm/main:grid-cols-2 @3xl/main:grid-cols-4">
              <StatTile label="Followers" value="12,480" caption="+312 in the last 7 days" icon={<Users />} filled />
              <StatTile label="Engagement rate" value="4.2%" caption="Across 18 posts this week" icon={<BarChart2 />} />
              <StatTile label="Posting streak" value="9 days" caption="Longest run: 21 days" icon={<Flame />} />
              <StatTile label="Scheduled" value="6" caption="Next one at 14:30" icon={<CalendarDays />} />
            </div>

            <div className="mt-4 grid gap-4 @3xl/main:grid-cols-3">
              <Card className="gap-0 overflow-hidden py-0 @3xl/main:col-span-2">
                <CardHeader className="border-b border-separator py-4">
                  <CardTitle>Today&rsquo;s queue</CardTitle>
                  <CardDescription>Nothing goes out that you have not approved.</CardDescription>
                  <CardAction>
                    <Button variant="outline" size="sm">
                      Open queue
                      <ArrowRight />
                    </Button>
                  </CardAction>
                </CardHeader>
                <CardContent className="px-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="pl-4">Post</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="hidden @lg/main:table-cell">Kind</TableHead>
                        <TableHead className="pr-4 text-right">Time</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {QUEUE.map((row) => (
                        <TableRow key={row.post}>
                          <TableCell className="max-w-48 truncate pl-4 font-medium">{row.post}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={row.tone}>
                              {row.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="mono-value hidden text-muted-foreground @lg/main:table-cell">
                            {row.kind}
                          </TableCell>
                          <TableCell className="mono-value pr-4 text-right text-tertiary">{row.when}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <ListGroup title="Workers" footnote="Drafts land in review; nothing posts on its own.">
                <ListRow
                  leading={<Bot />}
                  title="Morning thread"
                  description="Drafting from 3 saved signals"
                  trailing={<CascadeLoader className="size-4 text-action" label="Drafting" />}
                />
                <ListRow
                  leading={<Radar />}
                  title="Reply scout"
                  description="12 conversations worth a reply"
                  trailing={<span className="mono-value text-tertiary">2m</span>}
                />
                <ListRow
                  leading={<PenLine />}
                  title="Weekly recap"
                  description="Runs Fridays at 16:00"
                  trailing={<span className="mono-value text-tertiary">Fri</span>}
                />
              </ListGroup>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
