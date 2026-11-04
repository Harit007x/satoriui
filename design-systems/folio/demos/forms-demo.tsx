import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function FormsDemo() {
  return (
    <div className="grid w-full max-w-xl gap-5">
      <div className="grid gap-2">
        <Label htmlFor="folio-headline">Headline</Label>
        <Input id="folio-headline" defaultValue="Revenue grew for the ninth quarter" />
        <p className="text-[13px] text-muted-foreground">Sentence case. Under 70 characters reads in one line.</p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="folio-slug">Slug</Label>
        <Input id="folio-slug" defaultValue="revenue grew" aria-invalid="true" aria-describedby="folio-slug-error" />
        <p id="folio-slug-error" className="text-[13px] text-destructive">
          Use lowercase letters and hyphens, no spaces.
        </p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="folio-standfirst">Standfirst</Label>
        <Textarea id="folio-standfirst" rows={3} placeholder="Two sentences that say why this matters." />
      </div>
    </div>
  );
}
