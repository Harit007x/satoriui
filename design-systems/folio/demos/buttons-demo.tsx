import { ArrowRight, Download, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ButtonsDemo() {
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button>Publish report</Button>
        <Button variant="outline">
          <Download />
          Download PDF
        </Button>
        <Button variant="secondary">Save draft</Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="link">
          Read the methodology
          <ArrowRight />
        </Button>
        <Button variant="destructive">
          <Trash2 />
          Withdraw
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
        <Button disabled>
          <Loader2 className="animate-spin" />
          Typesetting
        </Button>
      </div>
    </div>
  );
}
