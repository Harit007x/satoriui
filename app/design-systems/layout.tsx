import { RouteLoader } from "@/components/route-loader";
import { DocsShell } from "@/components/docs/docs-shell";
import { ComponentsNavbar, DesignSystemsNav, GettingStartedNav } from "@/utils/constants";

export default function DesignSystemsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RouteLoader height={2} />
      <DocsShell
        gettingStarted={GettingStartedNav}
        designSystems={DesignSystemsNav}
        groups={ComponentsNavbar}
      >
        {children}
      </DocsShell>
    </>
  );
}
