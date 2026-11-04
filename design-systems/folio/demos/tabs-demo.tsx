import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function TabsDemo() {
  return (
    <Tabs defaultValue="summary" className="w-full max-w-xl">
      <TabsList>
        <TabsTrigger value="summary">Summary</TabsTrigger>
        <TabsTrigger value="figures">Figures</TabsTrigger>
        <TabsTrigger value="method">Method</TabsTrigger>
      </TabsList>
      <TabsContent value="summary" className="pt-4 text-[15px] leading-relaxed text-muted-foreground">
        Revenue rose 14% on the year, led by subscriptions. Costs grew more slowly, so the margin widened for a
        third quarter.
      </TabsContent>
      <TabsContent value="figures" className="pt-4 text-[15px] text-muted-foreground">
        Every figure in this report is unaudited.
      </TabsContent>
      <TabsContent value="method" className="pt-4 text-[15px] text-muted-foreground">
        Quarters run January, April, July and October.
      </TabsContent>
    </Tabs>
  );
}
