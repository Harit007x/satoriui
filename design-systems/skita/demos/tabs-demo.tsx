import { LayoutGrid, List, Map } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

/* Two kinds of tabs. The filled track switches between sections of a page;
   the line variant switches between views of the same data. */
export function TabsDemo() {
  return (
    <div className="grid w-full max-w-md gap-8">
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="docs">Docs</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="pt-2 text-xs text-muted-foreground">
          Three features in flight. The roadmap moves to Q1 on Friday.
        </TabsContent>
        <TabsContent value="tasks" className="pt-2 text-xs text-muted-foreground">
          Eighteen open, four in review.
        </TabsContent>
        <TabsContent value="docs" className="pt-2 text-xs text-muted-foreground">
          Twelve pages, two edited this week.
        </TabsContent>
      </Tabs>

      <Tabs defaultValue="board">
        <TabsList variant="line">
          <TabsTrigger value="board">
            <LayoutGrid />
            Board
          </TabsTrigger>
          <TabsTrigger value="list">
            <List />
            List
          </TabsTrigger>
          <TabsTrigger value="roadmap">
            <Map />
            Roadmap
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
