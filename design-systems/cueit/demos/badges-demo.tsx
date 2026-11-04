import { Loader2, TriangleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";

/* Outline pills in dense lists so colour does not shout; a solid fill only
   for the one state that must interrupt. The state is always named in words. */
export function BadgesDemo() {
  return (
    <div className="flex w-full flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline">Draft</Badge>
        <Badge variant="outline" className="tint-success">
          Finished
        </Badge>
        <Badge variant="outline" className="tint-info">
          <Loader2 className="animate-spin" />
          Rendering
        </Badge>
        <Badge variant="outline" className="tint-warning">
          Needs brief
        </Badge>
        <Badge variant="outline" className="tint-danger">
          <TriangleAlert />
          Failed
        </Badge>
        <Badge variant="outline" className="tint-action">
          Selected
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Badge>Solid</Badge>
        <Badge variant="secondary">Category</Badge>
        <Badge variant="destructive">Interrupt</Badge>
        <Badge variant="outline" className="mono-label px-2 py-1 text-tertiary">
          4K · 60fps
        </Badge>
      </div>
    </div>
  );
}
