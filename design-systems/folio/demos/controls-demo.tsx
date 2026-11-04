import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";

const heading = "font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground";

export function ControlsDemo() {
  return (
    <div className="@container w-full">
      <div className="grid gap-8 @md:grid-cols-3">
        <div className="grid content-start gap-3">
          <p className={heading}>Sections</p>
          {["Markets", "Companies", "Opinion"].map((s, i) => (
            <div key={s} className="flex items-center gap-2.5">
              <Checkbox id={`folio-sec-${s}`} defaultChecked={i < 2} />
              <Label htmlFor={`folio-sec-${s}`}>{s}</Label>
            </div>
          ))}
        </div>
        <div className="grid content-start gap-3">
          <p className={heading}>Edition</p>
          <RadioGroup defaultValue="morning" className="gap-3">
            {["Morning", "Evening", "Weekend"].map((e) => (
              <div key={e} className="flex items-center gap-2.5">
                <RadioGroupItem id={`folio-ed-${e}`} value={e.toLowerCase()} />
                <Label htmlFor={`folio-ed-${e}`}>{e}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>
        <div className="grid content-start gap-3">
          <p className={heading}>Delivery</p>
          {[
            { id: "email", label: "Email the briefing", on: true },
            { id: "push", label: "Breaking news alerts", on: false },
          ].map((d) => (
            <div key={d.id} className="flex items-center justify-between gap-4">
              <Label htmlFor={`folio-${d.id}`}>{d.label}</Label>
              <Switch id={`folio-${d.id}`} defaultChecked={d.on} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
