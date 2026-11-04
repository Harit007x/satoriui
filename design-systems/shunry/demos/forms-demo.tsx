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
        <h3 className="text-title3">New worker</h3>
        <p className="text-subhead text-muted-foreground">
          It drafts on a schedule; nothing posts until you approve it.
        </p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="title">Title</Label>
        <Input id="title" placeholder="Morning thread" />
        <p className="text-footnote text-muted-foreground">Only you see this name.</p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="style">Format</Label>
        <Select defaultValue="editorial">
          <SelectTrigger id="style" className="w-full">
            <SelectValue placeholder="Pick a format" />
          </SelectTrigger>
          {/* The menu portals to <body>, so it carries the scope class itself. */}
          <SelectContent className="ds-shunry">
            <SelectItem value="editorial">Single post</SelectItem>
            <SelectItem value="data">Thread</SelectItem>
            <SelectItem value="bold">Poll</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="email">Notify</Label>
        <Input id="email" type="email" defaultValue="ana@studio" aria-invalid />
        <p className="text-footnote text-on-danger-tint">Enter a full email address.</p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" placeholder="Topics to stay away from?" />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost">
          Cancel
        </Button>
        <Button type="submit">Create worker</Button>
      </div>
    </form>
  );
}
