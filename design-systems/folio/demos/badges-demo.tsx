import { Badge } from "@/components/ui/badge";

export function BadgesDemo() {
  return (
    <div className="flex w-full flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge>Lead story</Badge>
        <Badge variant="outline">Analysis</Badge>
        <Badge variant="outline">Q3 2026</Badge>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="tint-success">
          Published
        </Badge>
        <Badge variant="outline" className="tint-info">
          In review
        </Badge>
        <Badge variant="outline" className="tint-warning">
          Embargoed
        </Badge>
        <Badge variant="outline" className="tint-danger">
          Retracted
        </Badge>
      </div>
    </div>
  );
}
