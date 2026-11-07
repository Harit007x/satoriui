import SlideUpReveal from "@/packages/slide-up-reveal/slide-up-reveal";
import { ComponentDoc } from "@/components/docs/component-doc";
import { componentMetadata } from "@/lib/seo";
import CharactersFromCentreExample from "@/examples/slide-up-reveal/characters-from-centre";
import PlayOnDemandExample from "@/examples/slide-up-reveal/play-on-demand";

export const metadata = componentMetadata("slide-up-reveal");

export default function Page() {
  return (
    <>
      <ComponentDoc
        name="slide-up-reveal"
        examples={[
          {
            file: "characters-from-centre",
            title: "Characters from the centre",
            description: "Split into characters and start the stagger from the middle. A little bottom padding on charClassName keeps descenders from being clipped.",
            preview: <CharactersFromCentreExample />,
          },
          {
            file: "play-on-demand",
            title: "Play on demand",
            description: "Set trigger to false to hold the text back, and to true to play the reveal, for example after a form is sent.",
            preview: <PlayOnDemandExample />,
          },
        ]}
        preview={
          <SlideUpReveal className="text-foreground text-xl">
            Small details, done properly.
          </SlideUpReveal>
        }
        scale={0}
      />
    </>
  );
}
