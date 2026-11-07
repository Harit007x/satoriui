import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getPropsDoc } from "@/lib/component-props";
import { getExportInfo } from "@/lib/registry";

// The props table on every docs page is read from the source. These keep it
// from going quietly empty: each component must parse, and each prop needs a
// JSDoc description, which is also what users see in their editor.
const PACKAGES = fs
  .readdirSync(path.join(process.cwd(), "packages"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

describe.each(PACKAGES)("%s props", (name) => {
  const source = fs.readFileSync(path.join(process.cwd(), "packages", name, `${name}.tsx`), "utf8");
  const doc = getPropsDoc(source, getExportInfo(name, source).identifier);

  it("are found", () => {
    expect(doc?.props.length).toBeGreaterThan(0);
  });

  it("all have a description", () => {
    const missing = doc?.props.filter((p) => !p.description).map((p) => p.name);
    expect(missing).toEqual([]);
  });
});

describe("getPropsDoc", () => {
  it("reads defaults, unions, cva variants and inherited props", () => {
    const source = `
      import { cva, type VariantProps } from "class-variance-authority";
      type Tone = "calm" | "loud";
      const v = cva("", {
        variants: {
          /** Size step. */
          size: { sm: "", lg: "" },
        },
        defaultVariants: { size: "sm" },
      });
      interface Props extends VariantProps<typeof v>, Omit<React.ComponentProps<"button">, "type"> {
        /** Label text. */
        label: string;
        /** How it sounds. @default "calm" */
        tone?: Tone;
        /** @deprecated Old name. */
        old?: string;
      }
      export default function Thing({ label, tone, size }: Props) { return null; }
    `;
    const doc = getPropsDoc(source, "Thing");
    expect(doc?.props).toEqual([
      { name: "size", type: '"sm" | "lg"', required: false, defaultValue: '"sm"', description: "Size step." },
      { name: "label", type: "string", required: true, defaultValue: undefined, description: "Label text." },
      { name: "tone", type: '"calm" | "loud"', required: false, defaultValue: '"calm"', description: "How it sounds." },
    ]);
    expect(doc?.inherits).toEqual([{ label: "<button>", omitted: ["type"] }]);
  });
});
