import type { ReactNode } from "react";
import { ButtonsDemo } from "./cueit/demos/buttons-demo";
import { BadgesDemo } from "./cueit/demos/badges-demo";
import { CardsDemo } from "./cueit/demos/cards-demo";
import { ControlsDemo } from "./cueit/demos/controls-demo";
import { DashboardDemo } from "./cueit/demos/dashboard-demo";
import { FormsDemo } from "./cueit/demos/forms-demo";
import { OverlaysDemo } from "./cueit/demos/overlays-demo";
import { PalettesDemo } from "./cueit/demos/palettes-demo";
import { TableDemo } from "./cueit/demos/table-demo";
import { TabsDemo } from "./cueit/demos/tabs-demo";
import { BadgesDemo as SkitaBadgesDemo } from "./skita/demos/badges-demo";
import { ButtonsDemo as SkitaButtonsDemo } from "./skita/demos/buttons-demo";
import { CardsDemo as SkitaCardsDemo } from "./skita/demos/cards-demo";
import { ControlsDemo as SkitaControlsDemo } from "./skita/demos/controls-demo";
import { DashboardDemo as SkitaDashboardDemo } from "./skita/demos/dashboard-demo";
import { FormsDemo as SkitaFormsDemo } from "./skita/demos/forms-demo";
import { LoadingDemo as SkitaLoadingDemo } from "./skita/demos/loading-demo";
import { OverlaysDemo as SkitaOverlaysDemo } from "./skita/demos/overlays-demo";
import { TableDemo as SkitaTableDemo } from "./skita/demos/table-demo";
import { TabsDemo as SkitaTabsDemo } from "./skita/demos/tabs-demo";
import { BadgesDemo as FolioBadgesDemo } from "./folio/demos/badges-demo";
import { ButtonsDemo as FolioButtonsDemo } from "./folio/demos/buttons-demo";
import { CardsDemo as FolioCardsDemo } from "./folio/demos/cards-demo";
import { ControlsDemo as FolioControlsDemo } from "./folio/demos/controls-demo";
import { DashboardDemo as FolioDashboardDemo } from "./folio/demos/dashboard-demo";
import { FormsDemo as FolioFormsDemo } from "./folio/demos/forms-demo";
import { OverlaysDemo as FolioOverlaysDemo } from "./folio/demos/overlays-demo";
import { TableDemo as FolioTableDemo } from "./folio/demos/table-demo";
import { TabsDemo as FolioTabsDemo } from "./folio/demos/tabs-demo";

export type DemoEntry = {
  /** Anchor id on the docs page. */
  id: string;
  title: string;
  blurb: string;
  /** File under design-systems/<slug>/demos/, read for the Code tab. */
  file: string;
  /** Demos size themselves with `w-full`; the frame only centres them. */
  element: ReactNode;
};

/** The screen-level composition shown at the top of a design-system page. */
export const DESIGN_SYSTEM_HERO: Record<string, DemoEntry> = {
  cueit: {
    id: "overview",
    title: "A whole screen",
    blurb: "The foundation plus the three Cueit extras, composed into a dashboard.",
    file: "dashboard-demo.tsx",
    element: <DashboardDemo />,
  },
  skita: {
    id: "overview",
    title: "A whole screen",
    blurb: "The foundation plus the four Skita extras: a project home with the panel inset on the sidebar's canvas.",
    file: "dashboard-demo.tsx",
    element: <SkitaDashboardDemo />,
  },
  folio: {
    id: "overview",
    title: "A whole page",
    blurb: "The foundation plus the two Folio extras, composed into a quarterly report: masthead, figures, a ruled table and a note.",
    file: "dashboard-demo.tsx",
    element: <FolioDashboardDemo />,
  },
};

/** Component demos for each design system, in page order. */
export const DESIGN_SYSTEM_DEMOS: Record<string, DemoEntry[]> = {
  cueit: [
    {
      id: "buttons",
      title: "Buttons",
      blurb: "One primary per view. Hover steps the fill one stop darker; press shrinks to 97%; focus is a halo.",
      file: "buttons-demo.tsx",
      element: <ButtonsDemo />,
    },
    {
      id: "badges",
      title: "Badges",
      blurb: "Outline pills in dense lists so colour does not shout. Status tints come from the tint-* utilities.",
      file: "badges-demo.tsx",
      element: <BadgesDemo />,
    },
    {
      id: "forms",
      title: "Fields",
      blurb: "10px continuous corners with a visible edge. Focus turns the edge purple; an error replaces the hint.",
      file: "forms-demo.tsx",
      element: <FormsDemo />,
    },
    {
      id: "controls",
      title: "Selection controls",
      blurb: "18px boxes and circles painted purple when on. The switch is Apple's 51×31 and green: completion, not action.",
      file: "controls-demo.tsx",
      element: <ControlsDemo />,
    },
    {
      id: "tabs",
      title: "Tabs and segmented control",
      blurb: "The sunken track never animates. Tabs lift the active trigger; the segmented control slides a real thumb.",
      file: "tabs-demo.tsx",
      element: <TabsDemo />,
    },
    {
      id: "cards",
      title: "Cards and tiles",
      blurb: "18px corners, a hairline and elev-sm. The filled StatTile is the one point of emphasis a row gets.",
      file: "cards-demo.tsx",
      element: <CardsDemo />,
    },
    {
      id: "table",
      title: "Table",
      blurb: "Mono-label headers, tabular numbers, hairline rows, a quiet hover fill and a tint for the selected row.",
      file: "table-demo.tsx",
      element: <TableDemo />,
    },
    {
      id: "overlays",
      title: "Dialog, menu and tooltip",
      blurb: "Floating surfaces take thick material and elev-lg; the dialog is a 24px sheet. All scale in from 96%.",
      file: "overlays-demo.tsx",
      element: <OverlaysDemo />,
    },
    {
      id: "palettes",
      title: "Palettes",
      blurb: "A palette moves the action/brand pair and nothing else. Surfaces, neutrals, status hues and shape are the system.",
      file: "palettes-demo.tsx",
      element: <PalettesDemo />,
    },
  ],
  skita: [
    {
      id: "buttons",
      title: "Buttons",
      blurb: "sm is the everyday size. Hover fades the fill to 80%, a press nudges down 1px, and destructive is a red tint rather than a solid.",
      file: "buttons-demo.tsx",
      element: <SkitaButtonsDemo />,
    },
    {
      id: "badges",
      title: "Badges",
      blurb: "Square-cornered tags at the smallest step. Every colour is a tint behind a word; status hues come from the tint-* utilities.",
      file: "badges-demo.tsx",
      element: <SkitaBadgesDemo />,
    },
    {
      id: "forms",
      title: "Fields",
      blurb: "A zinc edge and no fill. Focus is a neutral ring; an error keeps a red ring and replaces the hint. 16px on phones.",
      file: "forms-demo.tsx",
      element: <SkitaFormsDemo />,
    },
    {
      id: "controls",
      title: "Selection controls",
      blurb: "A 4px box and a circle, filled green when on. Settings sit in an inset grouped list with a small, flat switch trailing.",
      file: "controls-demo.tsx",
      element: <SkitaControlsDemo />,
    },
    {
      id: "tabs",
      title: "Tabs",
      blurb: "A muted track with a lifted white trigger for sections, and the line variant for views of the same data.",
      file: "tabs-demo.tsx",
      element: <SkitaTabsDemo />,
    },
    {
      id: "cards",
      title: "Cards and lists",
      blurb: "Cards take a 10% ring instead of a border. Only one StatTile per row is filled green, so it stands out.",
      file: "cards-demo.tsx",
      element: <SkitaCardsDemo />,
    },
    {
      id: "table",
      title: "Table",
      blurb: "Headers in the foreground at medium weight, status as an icon colour, a half-muted hover and a muted selected row.",
      file: "table-demo.tsx",
      element: <SkitaTableDemo />,
    },
    {
      id: "overlays",
      title: "Dialog, menu and tooltip",
      blurb: "Floating surfaces share one radius and a ring. Menus open instantly, the dialog fades in over 100ms, the tooltip is inverted.",
      file: "overlays-demo.tsx",
      element: <SkitaOverlaysDemo />,
    },
    {
      id: "loading",
      title: "Loading",
      blurb: "The cascade for work measured in minutes, a skeleton for content on its way, a 4px bar for a known amount.",
      file: "loading-demo.tsx",
      element: <SkitaLoadingDemo />,
    },
  ],
  folio: [
    {
      id: "buttons",
      title: "Buttons",
      blurb: "Ink on paper, two-pixel corners. Hover lightens the ink; the outline button fills with ink. Nothing moves, nothing glows.",
      file: "buttons-demo.tsx",
      element: <FolioButtonsDemo />,
    },
    {
      id: "badges",
      title: "Badges",
      blurb: "Square tags in small-caps mono. Status is a tint behind a word, never a coloured dot alone.",
      file: "badges-demo.tsx",
      element: <FolioBadgesDemo />,
    },
    {
      id: "forms",
      title: "Fields",
      blurb: "A lighter sheet with a hairline edge. Focus is a printed vermilion outline; an error adds a rule down the left and replaces the hint.",
      file: "forms-demo.tsx",
      element: <FolioFormsDemo />,
    },
    {
      id: "controls",
      title: "Selection controls",
      blurb: "Square boxes, round radios and a square switch, all vermilion when on.",
      file: "controls-demo.tsx",
      element: <FolioControlsDemo />,
    },
    {
      id: "tabs",
      title: "Tabs",
      blurb: "Ruled, not boxed: the track is a hairline and the active tab underlines in vermilion.",
      file: "tabs-demo.tsx",
      element: <FolioTabsDemo />,
    },
    {
      id: "cards",
      title: "Figures and cards",
      blurb: "The Figure extra sets numbers like an annual report. Cards are flat sheets with serif italic titles.",
      file: "cards-demo.tsx",
      element: <FolioCardsDemo />,
    },
    {
      id: "table",
      title: "Table",
      blurb: "Set like a printed table: small-caps heads over a full ink rule, hairlines between rows, tabular figures.",
      file: "table-demo.tsx",
      element: <FolioTableDemo />,
    },
    {
      id: "overlays",
      title: "Dialog, menu and tooltip",
      blurb: "The only things that cast a shadow. The dialog has a heavy top rule; menu highlights invert to ink.",
      file: "overlays-demo.tsx",
      element: <FolioOverlaysDemo />,
    },
  ],
};
