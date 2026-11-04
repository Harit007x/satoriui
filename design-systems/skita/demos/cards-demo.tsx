import { CircleCheck, FileText, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ListGroup, ListRow } from "@/components/satori-ui/skita/list-group";
import { StatTile } from "@/components/satori-ui/skita/stat-tile";

/* Cards take a 10% ring, not a border, and no shadow. The filled StatTile
   is the one green surface a row gets. */
export function CardsDemo() {
  return (
    <div className="@container grid w-full gap-4">
      <div className="grid gap-3 @lg:grid-cols-3">
        <StatTile label="Shipped" value="7" caption="This week" icon={<CircleCheck />} filled />
        <StatTile label="Docs" value="12" caption="Two edited today" icon={<FileText />} />
        <StatTile label="Members" value="5" caption="One invite pending" icon={<Users />} />
      </div>
      <div className="grid gap-4 @lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Connect GitHub</CardTitle>
            <CardDescription>Merged pull requests close their tasks.</CardDescription>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Skita reads branch names like <code>ski-108-retry</code> and links them for you.
          </CardContent>
          <CardFooter className="gap-2">
            <Button size="sm">Connect</Button>
            <Button size="sm" variant="ghost">
              Later
            </Button>
          </CardFooter>
        </Card>
        <ListGroup title="Project" footnote="Only owners can change these.">
          <ListRow title="Visibility" trailing={<span className="text-muted-foreground">Members</span>} />
          <ListRow title="Issue prefix" trailing={<span className="text-muted-foreground">SKI</span>} />
          <ListRow title="Default view" trailing={<span className="text-muted-foreground">Board</span>} />
        </ListGroup>
      </div>
    </div>
  );
}
