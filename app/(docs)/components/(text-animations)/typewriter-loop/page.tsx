import TypewriterLoop from "@/packages/typewriter-loop/typewriter-loop";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import HeroHeadlineExample from "@/examples/typewriter-loop/hero-headline";
import OneColourExample from "@/examples/typewriter-loop/one-colour";
import SteadyLeadExample from "@/examples/typewriter-loop/steady-lead";

export const metadata = componentMetadata("typewriter-loop");

export default function Page() {
  return (
    <ComponentDoc
      name="typewriter-loop"
      preview={
        <TypewriterLoop className="text-2xl font-medium tracking-tight md:text-4xl">Design</TypewriterLoop>
      }
      examples={[
        {
          file: "hero-headline",
          title: "Hero headline",
          description: "The fixed part as children, the changing part as words. Size, weight and colour come from className or the surrounding text.",
          preview: <HeroHeadlineExample />,
        },
        {
          file: "one-colour",
          title: "One colour",
          description:
            "Pass one colour to keep it instead of changing with each word, and set interval to the seconds each word stays.",
          preview: <OneColourExample />,
        },
        {
          file: "steady-lead",
          title: "Steady lead text",
          description:
            "fluidWidth={false} keeps room for the longest word, so in a centred layout the lead text stays put and only the word wipes in and out.",
          preview: <SteadyLeadExample />,
        },
      ]}
    />
  );
}
