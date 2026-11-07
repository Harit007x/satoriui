/**
 * When each component first shipped and when it last changed, shown on its
 * docs page. Bump `updated` whenever you change a component's source, and add
 * a line to lib/changelog.ts. `pnpm registry:check` fails if a component is
 * missing here.
 *
 * Kept by hand rather than read from git: hosted builds use shallow clones,
 * where every file would look like it changed on the day of the deploy.
 */
export type ComponentDates = { added: string; updated: string };

export const COMPONENT_DATES: Record<string, ComponentDates> = {
  "keyboard": { added: "2026-01-23", updated: "2026-11-06" },
  "scroll-tracker": { added: "2026-01-30", updated: "2026-11-06" },
  "pro-button": { added: "2026-02-13", updated: "2026-11-06" },
  "typewriter-loop": { added: "2026-02-13", updated: "2026-11-06" },
  "cyberpunk-button": { added: "2026-02-26", updated: "2026-11-06" },
  "flip-clock": { added: "2026-02-26", updated: "2026-11-06" },
  "kinetic-grid": { added: "2026-03-01", updated: "2026-11-06" },
  "blur-reveal": { added: "2026-03-06", updated: "2026-11-06" },
  "encoded-reveal": { added: "2026-03-06", updated: "2026-11-06" },
  "slide-up-reveal": { added: "2026-03-06", updated: "2026-11-06" },
  "fluid-shader": { added: "2026-03-06", updated: "2026-11-06" },
  "shimmer-text": { added: "2026-03-07", updated: "2026-11-06" },
  "repelling-grid": { added: "2026-03-10", updated: "2026-11-06" },
  "sphere-shader": { added: "2026-03-10", updated: "2026-11-06" },
  "beacon-badge": { added: "2026-04-25", updated: "2026-11-06" },
};

/** "2026-11-05" → "Nov 5, 2026", fixed to UTC so server and client agree. */
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
