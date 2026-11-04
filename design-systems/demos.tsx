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
import { BadgesDemo as ShunryBadgesDemo } from "./shunry/demos/badges-demo";
import { ButtonsDemo as ShunryButtonsDemo } from "./shunry/demos/buttons-demo";
import { CardsDemo as ShunryCardsDemo } from "./shunry/demos/cards-demo";
import { ControlsDemo as ShunryControlsDemo } from "./shunry/demos/controls-demo";
import { DashboardDemo as ShunryDashboardDemo } from "./shunry/demos/dashboard-demo";
import { FormsDemo as ShunryFormsDemo } from "./shunry/demos/forms-demo";
import { LoadingDemo as ShunryLoadingDemo } from "./shunry/demos/loading-demo";
import { OverlaysDemo as ShunryOverlaysDemo } from "./shunry/demos/overlays-demo";
import { PalettesDemo as ShunryPalettesDemo } from "./shunry/demos/palettes-demo";
import { TableDemo as ShunryTableDemo } from "./shunry/demos/table-demo";
import { TabsDemo as ShunryTabsDemo } from "./shunry/demos/tabs-demo";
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
  shunry: {
    id: "overview",
    title: "A whole screen",
    blurb: "The foundation plus the five Shunry extras: the sidebar and top bar share the deepest warm ground, the canvas sits a step up, and only cards are white.",
    file: "dashboard-demo.tsx",
    element: <ShunryDashboardDemo />,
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
      blurb: "Cards take a 10% ring instead of a border. The filled StatTile is the one green surface a row gets.",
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
  shunry: [
    {
      id: "buttons",
      title: "Buttons",
      blurb: "One primary per view. Hover steps the fill one stop darker; press shrinks to 97%; focus is a halo.",
      file: "buttons-demo.tsx",
      element: <ShunryButtonsDemo />,
    },
    {
      id: "badges",
      title: "Badges",
      blurb: "Outline pills in dense lists so colour does not shout. Status tints come from the tint-* utilities, always named in words.",
      file: "badges-demo.tsx",
      element: <ShunryBadgesDemo />,
    },
    {
      id: "forms",
      title: "Fields",
      blurb: "10px continuous corners with a visible edge on a white card. Focus turns the edge orange; an error replaces the hint.",
      file: "forms-demo.tsx",
      element: <ShunryFormsDemo />,
    },
    {
      id: "controls",
      title: "Selection controls",
      blurb: "18px boxes and circles painted orange when on. Settings sit in an inset grouped list with Apple's 51×31 green switch trailing.",
      file: "controls-demo.tsx",
      element: <ShunryControlsDemo />,
    },
    {
      id: "tabs",
      title: "Tabs and segmented control",
      blurb: "Tabs lift the active trigger off a sunken track. The segmented control slides a raised thumb in its own recessed groove.",
      file: "tabs-demo.tsx",
      element: <ShunryTabsDemo />,
    },
    {
      id: "cards",
      title: "Cards and tiles",
      blurb: "White cards on the warm canvas: the ground does the lifting. The filled StatTile is the one point of emphasis a row gets.",
      file: "cards-demo.tsx",
      element: <ShunryCardsDemo />,
    },
    {
      id: "table",
      title: "Table",
      blurb: "A sunken header band of mono-labels, tabular numbers, hairline rows, a quiet hover and a tint for the selected row.",
      file: "table-demo.tsx",
      element: <ShunryTableDemo />,
    },
    {
      id: "overlays",
      title: "Dialog, menu and tooltip",
      blurb: "Menus and tooltips keep the thick material: they float over content. The dialog is a 24px sheet on the raised ground.",
      file: "overlays-demo.tsx",
      element: <ShunryOverlaysDemo />,
    },
    {
      id: "loading",
      title: "Loading",
      blurb: "The cascade for work measured in minutes, a skeleton for content on its way, a pill bar for a known amount.",
      file: "loading-demo.tsx",
      element: <ShunryLoadingDemo />,
    },
    {
      id: "palettes",
      title: "Palettes and colour swap",
      blurb: "Shunry ships with the swap on: orange acts, purple is identity. Turn it off for the unswapped pair; a palette moves the pair and nothing else.",
      file: "palettes-demo.tsx",
      element: <ShunryPalettesDemo />,
    },
  ],
};
