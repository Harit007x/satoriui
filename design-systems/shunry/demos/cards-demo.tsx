import { BarChart2, Flame, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { StatTile } from "@/components/satori-ui/shunry/stat-tile";

/* White cards on the warm canvas: the ground does most of the lifting, and a
   hairline plus elev-sm is the heaviest treatment in the system. At most one
   filled tile per row: that is the single point of emphasis a view gets. */
export function CardsDemo() {
  return (
    <div className="@container flex w-full flex-col gap-4">
      <div className="grid gap-3 @lg:grid-cols-3">
        <StatTile label="Followers" value="12,480" caption="+312 in the last 7 days" icon={<Users />} filled />
        <StatTile label="Engagement rate" value="4.2%" caption="Across 18 posts this week" icon={<BarChart2 />} />
        <StatTile label="Posting streak" value="9 days" caption="Longest run: 21 days" icon={<Flame />} />
      </div>

      <div className="grid gap-4 @lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Voice</CardTitle>
            <CardDescription>What every draft is written to sound like.</CardDescription>
            <CardAction>
              <Button variant="ghost" size="sm">
                Edit
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="text-subhead text-muted-foreground">
            Plain-spoken · 3 rules · 2 sample posts
          </CardContent>
          <CardFooter className="border-t border-separator pt-4">
            <Button variant="outline" size="sm">
              Edit style guide
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Loading</CardTitle>
            <CardDescription>Skeletons take the field radius on the sunken fill.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="mt-2 h-9 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
