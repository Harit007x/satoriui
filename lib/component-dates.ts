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
  "keyboard": { added: "2026-01-23", updated: "2026-11-05" },
  "scroll-tracker": { added: "2026-01-30", updated: "2026-11-05" },
  "pro-button": { added: "2026-02-13", updated: "2026-11-05" },
  "typewriter-loop": { added: "2026-02-13", updated: "2026-11-05" },
  "cyberpunk-button": { added: "2026-02-26", updated: "2026-11-05" },
  "flip-clock": { added: "2026-02-26", updated: "2026-11-05" },
  "kinetic-grid": { added: "2026-03-01", updated: "2026-11-05" },
  "blur-reveal": { added: "2026-03-06", updated: "2026-11-05" },
  "encoded-reveal": { added: "2026-03-06", updated: "2026-11-05" },
  "slide-up-reveal": { added: "2026-03-06", updated: "2026-11-05" },
  "fluid-shader": { added: "2026-03-06", updated: "2026-11-05" },
  "shimmer-text": { added: "2026-03-07", updated: "2026-11-05" },
  "repelling-grid": { added: "2026-03-10", updated: "2026-11-05" },
  "sphere-shader": { added: "2026-03-10", updated: "2026-11-05" },
  "beacon-badge": { added: "2026-04-25", updated: "2026-11-05" },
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
