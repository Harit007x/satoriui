import { CheckCircle2, Film, Timer } from "lucide-react";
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
import { StatTile } from "@/components/satori-ui/cueit/stat-tile";

/* A hairline plus elev-sm is the heaviest treatment in the system. At most
   one filled tile per row: that is the single point of emphasis a view gets. */
export function CardsDemo() {
  return (
    <div className="@container flex w-full flex-col gap-4">
      <div className="grid gap-3 @lg:grid-cols-3">
        <StatTile label="Videos finished" value="34" caption="6 in the last 7 days" icon={<CheckCircle2 />} filled />
        <StatTile label="Runtime produced" value="1h 12m" caption="Ready to publish" icon={<Film />} />
        <StatTile label="In progress" value="1" caption="Rendering right now" icon={<Timer />} />
      </div>

      <div className="grid gap-4 @lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Workspace</CardTitle>
            <CardDescription>Where your team and brand kit live.</CardDescription>
            <CardAction>
              <Button variant="ghost" size="sm">
                Edit
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="text-subhead text-muted-foreground">
            Studio · 4 members · 2 brand kits
          </CardContent>
          <CardFooter className="border-t border-separator pt-4">
            <Button variant="outline" size="sm">
              Invite someone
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
