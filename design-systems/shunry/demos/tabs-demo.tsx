"use client";

import { useState } from "react";
import { Grid2X2, List, Rows3 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SegmentedControl } from "@/components/satori-ui/shunry/segmented-control";

export function TabsDemo() {
  const [view, setView] = useState<"grid" | "list" | "rows">("grid");

  return (
    <div className="flex w-full flex-col gap-8">
      <Tabs defaultValue="overview" className="w-full max-w-md">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transcript">Drafts</TabsTrigger>
          <TabsTrigger value="beats">Runs</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="pt-3 text-subhead text-muted-foreground">
          The worker at a glance: schedule, sources and voice.
        </TabsContent>
        <TabsContent value="transcript" className="pt-3 text-subhead text-muted-foreground">
          Everything it wrote, waiting for your approval.
        </TabsContent>
        <TabsContent value="beats" className="pt-3 text-subhead text-muted-foreground">
          Each run, when it started and what it produced.
        </TabsContent>
      </Tabs>

      <div className="flex flex-wrap items-center gap-6">
        <SegmentedControl
          aria-label="Layout"
          value={view}
          onChange={setView}
          options={[
            { value: "grid", label: "Grid", icon: <Grid2X2 /> },
            { value: "list", label: "List", icon: <List /> },
            { value: "rows", label: "Rows", icon: <Rows3 /> },
          ]}
        />
        <SegmentedControl
          aria-label="Range"
          size="sm"
          value="30d"
          onChange={() => {}}
          options={[
            { value: "7d", label: "7d" },
            { value: "30d", label: "30d" },
            { value: "90d", label: "90d" },
          ]}
        />
      </div>
    </div>
  );
}
