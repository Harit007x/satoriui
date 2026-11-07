import { ImageResponse } from "next/og";
import { getRegistryItem } from "@/lib/registry";
import { DESIGN_SYSTEMS } from "@/design-systems";
import { COMPONENT_COUNT, flattenComponentsNav } from "@/utils/constants";

/**
 * Share images (1200×630) for every page, rendered once at build time.
 * Keys: a component's registry name, "ds-<slug>" for a design system, or one
 * of the fixed pages below. Referenced through ogImage() in lib/seo.ts.
 *
 * They follow the home page hero: the light theme, the Kinetic Grid fading
 * into the page, and the serif accent line. The home image is the
 * hero itself; every other page uses the same look with its own title.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

const W = 1200;
const H = 630;

// The light theme's tokens (app/globals.css), as hex: the image renderer
// doesn't read oklch.
const C = {
  background: "#fefdfd",
  foreground: "#0f0f12",
  primary: "#1289e7",
  muted: "#686871",
  border: "#dfdfe2",
  // The Kinetic Grid's accent in the hero.
  accent: "#4a9eff",
};
// The gradient on the hero's serif line.
const ACCENT_GRADIENT = "linear-gradient(90deg, #2f6fe0 0%, #5b55d9 50%, #8a4fd0 100%)";

type Card = {
  eyebrow: string;
  title: string;
  description: string;
  /** Shown as a terminal line along the bottom (component pages). */
  command?: string;
};

const PAGES: Record<string, Card> = {
  home: {
    eyebrow: "",
    title: "Animated components for shadcn/ui.",
    description:
      "Backgrounds, buttons, text effects and complete design systems. Add one with the shadcn CLI and the code lands in your project.",
  },
  components: {
    eyebrow: "Components",
    title: "Every Satori UI component",
    description: "Backgrounds, buttons, text animations and WebGL shaders for React and shadcn/ui.",
  },
  "design-systems": {
    eyebrow: "Design systems",
    title: "Re-skin shadcn/ui with one stylesheet",
    description: "Complete design systems: tokens, fonts and component styles, installed with one command.",
  },
  changelog: {
    eyebrow: "Changelog",
    title: "What's new in Satori UI",
    description: "New components, improvements and fixes, newest first.",
  },
  mcp: {
    eyebrow: "MCP server",
    title: "Satori UI for AI coding assistants",
    description: "Let Claude, Cursor or VS Code search and install components. No key, nothing to install.",
  },
};

function card(key: string): Card | null {
  if (PAGES[key]) return PAGES[key];
  if (key.startsWith("ds-")) {
    const ds = DESIGN_SYSTEMS.find((d) => d.slug === key.slice(3));
    return ds ? { eyebrow: "Design system", title: ds.title, description: ds.description } : null;
  }
  const nav = flattenComponentsNav().find((n) => n.name === key);
  const item = getRegistryItem(key);
  return nav && item
    ? {
        eyebrow: nav.group,
        title: nav.title,
        description: item.description ?? "",
        command: `npx shadcn@latest add @satoriui/${key}`,
      }
    : null;
}

export function generateStaticParams() {
  return [
    ...Object.keys(PAGES),
    ...DESIGN_SYSTEMS.map((d) => `ds-${d.slug}`),
    ...flattenComponentsNav().flatMap((n) => (n.name ? [n.name] : [])),
  ].map((key) => ({ key }));
}

/* ---------- Artwork ---------- */

const svgUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

/**
 * The Kinetic Grid at rest, with one ripple caught mid-spread, masked so it
 * dissolves into the page on every side like the hero's.
 */
function gridArt(rippleX: number, rippleY: number) {
  const step = 48;
  const ox = (W / 2) % step;
  const lines: string[] = [];
  const dots: string[] = [];
  for (let x = ox; x <= W; x += step) lines.push(`M${x} 0V${H}`);
  for (let y = 15; y <= H; y += step) lines.push(`M0 ${y}H${W}`);
  for (let x = ox; x <= W; x += step) {
    for (let y = 15; y <= H; y += step) {
      // Nodes near the ripple light up in the accent colour.
      const d = Math.hypot(x - rippleX, y - rippleY);
      const lit = d > 70 && d < 150;
      dots.push(
        `<circle cx="${x}" cy="${y}" r="${lit ? 2.6 : 1.6}" fill="${lit ? C.accent : C.foreground}" fill-opacity="${lit ? 0.85 : 0.16}"/>`,
      );
    }
  }
  return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="fade" cx="50%" cy="40%" r="62%">
      <stop offset="0.35" stop-color="#fff"/>
      <stop offset="1" stop-color="#000"/>
    </radialGradient>
    <mask id="m"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
  </defs>
  <g mask="url(#m)">
    <path d="${lines.join("")}" stroke="${C.foreground}" stroke-opacity="0.07" stroke-width="1"/>
    ${dots.join("")}
    <circle cx="${rippleX}" cy="${rippleY}" r="110" fill="none" stroke="${C.accent}" stroke-opacity="0.35" stroke-width="1.5"/>
    <circle cx="${rippleX}" cy="${rippleY}" r="190" fill="none" stroke="${C.accent}" stroke-opacity="0.14" stroke-width="1.5"/>
  </g>
</svg>`);
}

/** The Satori mark in the site's colours, as LogoMark draws it in light mode. */
const LOGO = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="64" fill="${C.foreground}"/>
  <path transform="translate(0 21) scale(1 0.9)" fill="${C.primary}" d="M252.438 70.875C255 73 255 73 256 75C256.117 77.0305 256.17 79.0649 256.193 81.0986C256.209 82.3805 256.225 83.6623 256.242 84.983C256.253 86.3897 256.264 87.7964 256.273 89.2031C256.279 89.9109 256.284 90.6187 256.29 91.348C256.316 95.0961 256.336 98.8441 256.35 102.592C256.363 105.691 256.391 108.788 256.432 111.886C256.482 115.63 256.506 119.373 256.513 123.117C256.52 124.541 256.535 125.965 256.559 127.389C256.758 139.931 256.758 139.931 253.589 143.84C249.438 147.303 246.353 148.213 241.062 149.188C225.746 152.635 212.498 162.269 203.715 175.184C194.935 189.603 191.293 206.448 194.407 223.189C198.637 240.256 208.14 254.666 223 264C230.638 268.537 238.037 271.027 246.652 272.848C250.538 274.185 252.331 275.928 255 279C255.33 279.33 255.66 279.66 256 280C256.12 281.992 256.17 283.989 256.193 285.985C256.209 287.267 256.225 288.549 256.242 289.87C256.253 291.282 256.264 292.694 256.273 294.105C256.279 294.814 256.284 295.523 256.29 296.253C256.316 300.008 256.336 303.762 256.35 307.517C256.367 311.39 256.411 315.262 256.462 319.134C256.496 322.115 256.508 325.096 256.513 328.078C256.52 329.505 256.535 330.932 256.559 332.358C256.758 344.928 256.758 344.928 253.654 348.88C248.64 352.885 243.095 351.594 237 351C200.866 346.731 167.705 325.984 145 298C131.964 280.715 123.165 261.059 118.458 239.966C118.158 238.676 117.824 237.394 117.456 236.122C115.305 228.146 115.605 219.885 115.625 211.688C115.625 210.885 115.625 210.082 115.626 209.255C115.658 196.775 116.457 185.035 120 173C120.182 172.344 120.364 171.688 120.551 171.013C130.552 135.46 155.195 105.313 186.875 86.8125C201.49 78.7205 216.412 73.277 232.875 70.25C233.565 70.1221 234.254 69.9941 234.965 69.8623C241.043 68.823 246.857 67.8313 252.438 70.875Z"/>
  <path transform="translate(0 30.2) scale(1 0.9)" fill="${C.background}" d="M317.438 174.219C351.124 191.062 377.956 220.117 390 256C391.933 262.264 393.589 268.598 395 275C395.188 275.827 395.375 276.654 395.569 277.507C397.152 285.177 397.347 292.684 397.313 300.5C397.309 301.488 397.309 301.488 397.306 302.495C397.099 342.013 381.718 377.524 353.67 405.376C339.427 419.224 322.351 428.68 304 436C302.956 436.42 301.912 436.84 300.836 437.273C290.081 441.214 273.349 445.717 262 443C258.864 440.449 257.193 438.943 256.372 434.927C256.371 433.78 256.37 432.634 256.369 431.453C256.357 430.148 256.344 428.843 256.331 427.499C256.343 426.083 256.357 424.666 256.371 423.25C256.37 421.789 256.368 420.329 256.364 418.868C256.361 415.812 256.376 412.756 256.403 409.699C256.437 405.788 256.431 401.879 256.413 397.968C256.402 394.953 256.411 391.938 256.426 388.924C256.431 387.482 256.431 386.04 256.424 384.599C256.419 382.581 256.442 380.564 256.467 378.547C256.473 377.401 256.479 376.254 256.485 375.073C257.109 371.35 258.409 369.693 261 367C263.94 365.1 266.841 364.551 270.25 363.875C286.824 359.823 300.572 350.274 310 336C318.283 321.916 321.75 304.619 318.094 288.531C315.937 280.279 313.017 272.962 308 266C307.233 264.851 307.233 264.851 306.449 263.68C297.673 251.321 282.274 242.726 267.438 240.125C263.426 239.272 260.951 237.951 258 235C256.607 232.215 256.85 229.91 256.823 226.794C256.81 225.489 256.797 224.183 256.784 222.839C256.776 221.407 256.769 219.975 256.762 218.543C256.758 217.823 256.754 217.103 256.75 216.361C256.729 212.549 256.714 208.737 256.705 204.925C256.694 200.991 256.66 197.057 256.62 193.123C256.594 190.095 256.585 187.068 256.582 184.04C256.577 182.59 256.565 181.14 256.547 179.69C256.522 177.659 256.526 175.626 256.53 173.594C256.524 172.439 256.518 171.284 256.512 170.093C257.107 166.32 258.317 164.674 261 162C276.795 156.735 302.764 167.682 317.438 174.219Z"/>
</svg>`);

/* ---------- Fonts ---------- */

type Font = { name: string; data: ArrayBuffer; weight: 400 | 600; style: "normal" | "italic" };

const WANTED_FONTS: { name: string; axis: string; weight: Font["weight"]; style: Font["style"] }[] = [
  { name: "Geist", axis: "wght@400", weight: 400, style: "normal" },
  { name: "Geist", axis: "wght@600", weight: 600, style: "normal" },
  { name: "Geist Mono", axis: "wght@400", weight: 400, style: "normal" },
  { name: "Instrument Serif", axis: "ital@1", weight: 400, style: "italic" },
];

/** One font file from Google Fonts. Asked for without a browser user agent, it serves TrueType. */
async function loadFont(family: string, axis: string) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:${axis}`)).text();
  const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
  if (!src) throw new Error(`No TrueType file for ${family}`);
  return (await fetch(src)).arrayBuffer();
}

/**
 * The site's fonts, downloaded once and shared by every image in the build.
 * If one fails to download, the images still render, in the fallback face.
 */
let fontsPromise: Promise<Font[]> | null = null;
function loadFonts() {
  fontsPromise ??= Promise.allSettled(WANTED_FONTS.map((f) => loadFont(f.name, f.axis))).then((results) =>
    results.flatMap((r, i) => {
      if (r.status === "fulfilled") {
        const { name, weight, style } = WANTED_FONTS[i];
        return [{ name, data: r.value, weight, style }];
      }
      console.warn(`[og] ${WANTED_FONTS[i].name} didn't download; using the fallback face.`);
      return [];
    }),
  );
  return fontsPromise;
}

/* ---------- Layout ---------- */

const SANS = "Geist, sans-serif";
const MONO = "'Geist Mono', monospace";
const SERIF = "'Instrument Serif', serif";

const systemsWord = () => {
  const words = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
  return words[DESIGN_SYSTEMS.length] ?? String(DESIGN_SYSTEMS.length);
};

function Wordmark({ size = 30 }: { size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.4 }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG, not a page */}
      <img src={LOGO} width={size * 1.25} height={size * 1.25} alt="" />
      <div style={{ display: "flex", fontSize: size, fontWeight: 600, letterSpacing: -0.6, color: C.foreground }}>
        Satori
        <span style={{ fontWeight: 400, color: C.primary }}>UI</span>
      </div>
    </div>
  );
}

function HomeCard({ stats, badge }: { stats: string; badge: string }) {
  return (
    // Centred in the frame, nudged down a little to clear the logo row.
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        paddingTop: 56,
      }}
    >
      {/* The "New" pill above the hero headline. */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "6px 18px 6px 6px",
          borderRadius: 999,
          border: `1px solid ${C.border}`,
          background: "rgba(255,255,255,0.85)",
          fontSize: 20,
          color: C.muted,
          boxShadow: "0 2px 8px rgba(15,15,18,0.05)",
        }}
      >
        <div
          style={{
            display: "flex",
            padding: "3px 12px",
            borderRadius: 999,
            background: C.foreground,
            color: C.background,
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          New
        </div>
        {badge}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 30,
          fontSize: 96,
          lineHeight: 1.02,
          letterSpacing: -3.4,
          fontWeight: 600,
          color: C.foreground,
        }}
      >
        <div style={{ display: "flex" }}>Animated components</div>
        <div
          style={{
            display: "flex",
            fontFamily: SERIF,
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: 112,
            letterSpacing: -1.5,
            paddingRight: 12,
            backgroundImage: ACCENT_GRADIENT,
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          for shadcn/ui.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          marginTop: 26,
          maxWidth: 760,
          textAlign: "center",
          fontSize: 25,
          lineHeight: 1.45,
          color: C.muted,
        }}
      >
        {PAGES.home.description}
      </div>

      <div
        style={{
          display: "flex",
          marginTop: 34,
          fontFamily: MONO,
          fontSize: 16,
          letterSpacing: 2.4,
          textTransform: "uppercase",
          color: C.muted,
        }}
      >
        {stats}
      </div>
    </div>
  );
}

function PageCard({ c }: { c: Card }) {
  // Three lines at most, cut at a word boundary.
  const description =
    c.description.length > 140
      ? `${c.description.slice(0, 140).replace(/[\s,;:.-]+\S*$/, "")}…`
      : c.description;
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, gap: 22 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontFamily: MONO,
          fontSize: 20,
          letterSpacing: 3,
          textTransform: "uppercase",
          color: C.muted,
        }}
      >
        <div style={{ display: "flex", width: 10, height: 10, borderRadius: 999, background: C.accent }} />
        {c.eyebrow}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: c.title.length > 30 ? 70 : 88,
          fontWeight: 600,
          lineHeight: 1.04,
          letterSpacing: c.title.length > 30 ? -2.4 : -3,
          color: C.foreground,
          maxWidth: 1000,
        }}
      >
        {c.title}
      </div>
      <div style={{ display: "flex", fontSize: 28, lineHeight: 1.45, color: C.muted, maxWidth: 940 }}>
        {description}
      </div>
    </div>
  );
}

function Footer({ c, stats }: { c: Card; stats: string }) {
  if (c.command) {
    // The install line from the hero's live window.
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          alignSelf: "flex-start",
          padding: "14px 22px",
          borderRadius: 14,
          border: `1px solid ${C.border}`,
          background: "rgba(244,244,246,0.9)",
          fontFamily: MONO,
          fontSize: 22,
          color: C.foreground,
        }}
      >
        <span style={{ color: "rgba(104,104,113,0.6)" }}>$</span>
        {c.command}
      </div>
    );
  }
  return (
    <div
      style={{
        display: "flex",
        fontFamily: MONO,
        fontSize: 17,
        letterSpacing: 2.4,
        textTransform: "uppercase",
        color: C.muted,
      }}
    >
      {stats}
    </div>
  );
}

export async function GET(_req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const c = card(key);
  if (!c) return new Response("Not found", { status: 404 });

  const isHome = key === "home";
  const stats = `${COMPONENT_COUNT} components · ${DESIGN_SYSTEMS.length} design systems · MCP server · MIT`;
  const badge = `${systemsWord()} complete design systems`;
  const domain = "satoriui.site";

  const fonts = await loadFonts();

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "56px 72px",
          background: C.background,
          color: C.foreground,
          fontFamily: SANS,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG, not a page */}
        <img
          src={isHome ? gridArt(W / 2 + 312, 120) : gridArt(W - 216, 168)}
          width={W}
          height={H}
          alt=""
          style={{ position: "absolute", top: 0, left: 0 }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Wordmark size={isHome ? 26 : 30} />
          <div style={{ display: "flex", fontFamily: MONO, fontSize: 20, color: C.muted }}>{domain}</div>
        </div>

        {isHome ? (
          <div style={{ position: "absolute", top: 0, left: 0, width: W, height: H, display: "flex" }}>
            <HomeCard stats={stats} badge={badge} />
          </div>
        ) : (
          // A real element, not a fragment: the image renderer lays fragments out as a row.
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <PageCard c={c} />
            <Footer c={c} stats={stats} />
          </div>
        )}
      </div>
    ),
    { width: W, height: H, fonts },
  );
}
