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

/* Labels sit above, hints below; an error replaces the hint and the field
   keeps a red ring until it is fixed. Fields are 16px on phones so iOS
   never zooms the page on focus. */
export function FormsDemo() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="grid w-full max-w-md gap-4 rounded-lg border border-border bg-card p-5"
    >
      <div className="grid gap-1">
        <h3 className="font-heading text-lg font-medium">New feature</h3>
        <p className="text-xs text-muted-foreground">It lands on the roadmap as Planned.</p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="feature">Name</Label>
        <Input id="feature" placeholder="Drag to reorder roadmap" />
        <p className="text-2xs text-muted-foreground">Shown on the public changelog.</p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="project">Project</Label>
        <Select defaultValue="web">
          <SelectTrigger id="project" className="w-full">
            <SelectValue placeholder="Pick a project" />
          </SelectTrigger>
          {/* The menu portals to <body>, so it carries the scope class itself. */}
          <SelectContent className="ds-skita">
            <SelectItem value="web">Skita web</SelectItem>
            <SelectItem value="billing">Billing service</SelectItem>
            <SelectItem value="docs">Docs site</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="slug">Issue prefix</Label>
        <Input id="slug" defaultValue="ski 1" aria-invalid />
        <p className="text-2xs text-destructive">Letters only, no spaces.</p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="why">Why it matters</Label>
        <Textarea id="why" placeholder="Who asked for it, and what it unblocks." />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" size="sm" variant="ghost">
          Cancel
        </Button>
        <Button type="submit" size="sm">
          Create feature
        </Button>
      </div>
    </form>
  );
}
