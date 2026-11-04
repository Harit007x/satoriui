import { Badge } from "@/components/ui/badge";

/* Square-cornered tags at the smallest step. Every colour is a tint behind
   a word; nothing is a solid fill. Status hues come from tint-* utilities. */
export function BadgesDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Badge>Shipped</Badge>
        <Badge variant="secondary">Draft</Badge>
        <Badge variant="outline">Backlog</Badge>
        <Badge variant="destructive">Blocked</Badge>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Badge variant="outline" className="tint-success">
          Done
        </Badge>
        <Badge variant="outline" className="tint-info">
          In review
        </Badge>
        <Badge variant="outline" className="tint-warning">
          In progress
        </Badge>
        <Badge variant="outline" className="tint-danger">
          Overdue
        </Badge>
      </div>
    </div>
  );
}
