"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

/* The label never moves: there is no floating-label animation anywhere in
   this system. On error the hint is replaced by the message; they never stack. */
export function FormsDemo() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="grid w-full max-w-md gap-5 rounded-card squircle border border-separator bg-surface p-6 shadow-(--ds-elev-sm)"
    >
      <div className="grid gap-1">
        <h3 className="text-title3">Brief the render</h3>
        <p className="text-subhead text-muted-foreground">
          Tell it what the panel should argue.
        </p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="title">Title</Label>
        <Input id="title" placeholder="Why onboarding emails fail" />
        <p className="text-footnote text-muted-foreground">Shown above the video on the share page.</p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="style">Style</Label>
        <Select defaultValue="editorial">
          <SelectTrigger id="style" className="w-full">
            <SelectValue placeholder="Pick a style" />
          </SelectTrigger>
          {/* The menu portals to <body>, so it carries the scope class itself. */}
          <SelectContent className="ds-cueit">
            <SelectItem value="editorial">Editorial</SelectItem>
            <SelectItem value="data">Data-led</SelectItem>
            <SelectItem value="bold">Bold claims</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="email">Notify</Label>
        <Input id="email" type="email" defaultValue="mara@studio" aria-invalid />
        <p className="text-footnote text-on-danger-tint">Enter a full email address.</p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" placeholder="Anything the panel should avoid saying?" />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost">
          Cancel
        </Button>
        <Button type="submit">Start render</Button>
      </div>
    </form>
  );
}
