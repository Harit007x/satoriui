import { MoreHorizontal, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

/* `sm` is Skita's everyday size: it lines up with the toolbar controls.
   Destructive is a red tint, not a solid; a press nudges down 1px. */
export function ButtonsDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button size="sm">
          <Plus />
          New task
        </Button>
        <Button size="sm" variant="outline">
          Share
        </Button>
        <Button size="sm" variant="secondary">
          Duplicate
        </Button>
        <Button size="sm" variant="ghost">
          Cancel
        </Button>
        <Button size="sm" variant="destructive">
          <Trash2 />
          Delete
        </Button>
        <Button size="sm" variant="link">
          Changelog
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="icon-sm" variant="outline" aria-label="More">
          <MoreHorizontal />
        </Button>
        <Button size="sm" disabled>
          Disabled
        </Button>
      </div>
    </div>
  );
}
