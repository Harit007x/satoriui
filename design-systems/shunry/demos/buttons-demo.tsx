import { ArrowRight, Loader2, PenLine, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ButtonsDemo() {
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button>
          <PenLine />
          New post
        </Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">
          Learn more
          <ArrowRight />
        </Button>
        <Button variant="destructive">
          <Trash2 />
          Delete
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large, 44px touch target</Button>
        <Button size="icon" aria-label="Add">
          <Plus />
        </Button>
        <Button disabled>
          <Loader2 className="animate-spin" />
          Saving
        </Button>
      </div>
    </div>
  );
}
