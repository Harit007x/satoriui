import { JSX } from "react";

export type SideNavItem = {
  title: string;
  path: string;
  /** Registry name, e.g. "keyboard" (page slug may differ, e.g. "keyboard-ui"). */
  name?: string;
  badge?: "new" | "updated";
  indicator?: boolean;
  icon?: JSX.Element;
  submenu?: boolean;
  subMenuItems?: SideNavItem[];
};

export type Error = {
  error: {
    data: {
      message: string;
    };
  };
};

export interface SideNavState {
  sidebarOpen: boolean;
  setSidebarOpen: (val: boolean) => void;
}

export type SideNavbar = {
  title: string;
  /** Anchor slug used on the components index page. */
  slug?: string;
  items: SideNavItem[];
};
