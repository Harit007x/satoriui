import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

/**
 * A split sign-in page: the form on one side, a customer quote on the
 * emphasised surface on the other. The quote panel drops away when the
 * container is narrow, so it works full-screen or inside a dialog.
 *
 * Written against the block contract only, so it takes the look of
 * whichever design system scopes it. Point `action` at your sign-in
 * handler (a server action or a URL).
 */

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.24 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.11A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.11V7.05H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.95l3.66-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.96 10.96 0 0 0 12 1 11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z" />
    </svg>
  );
}

export type Auth01Props = Omit<React.ComponentProps<"div">, "children"> & {
  brand?: string;
  /** Where the form posts. */
  action?: React.ComponentProps<"form">["action"];
  signUpHref?: string;
  forgotHref?: string;
};

export function Auth01({
  brand = "Duebird",
  action,
  signUpHref = "#",
  forgotHref = "#",
  className,
  ...props
}: Auth01Props) {
  return (
    <div className={cn("@container/auth w-full", className)} {...props}>
      <div className="ds-shell grid min-h-[600px] overflow-hidden @3xl/auth:grid-cols-2">
        <div className="flex flex-col bg-background p-6 @md/auth:p-10">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="ds-mark flex size-7 items-center justify-center text-xs">
              {brand.charAt(0)}
            </span>
            <span className="ds-text font-semibold">{brand}</span>
          </div>

          <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 py-10">
            <div>
              <h1 className="ds-title text-foreground">Welcome back</h1>
              <p className="ds-subtitle mt-1">Sign in to pick up where you left off.</p>
            </div>

            <Button type="button" variant="outline" className="w-full">
              <GoogleMark />
              Continue with Google
            </Button>

            <div className="flex items-center gap-3">
              <Separator className="flex-1" />
              <span className="ds-label">or</span>
              <Separator className="flex-1" />
            </div>

            <form action={action} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="auth-email">Email</Label>
                <Input id="auth-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-2">
                  <Label htmlFor="auth-password">Password</Label>
                  <a href={forgotHref} className="ds-link ds-small">
                    Forgot it?
                  </a>
                </div>
                <Input id="auth-password" name="password" type="password" autoComplete="current-password" required />
              </div>
              <Button type="submit" className="mt-1 w-full">
                Sign in
              </Button>
            </form>

            <p className="ds-small text-center text-muted-foreground">
              New to {brand}?{" "}
              <a href={signUpHref} className="ds-link">
                Create an account
              </a>
            </p>
          </div>

          <p className="ds-meta">By signing in you agree to the terms and privacy policy.</p>
        </div>

        <aside className="ds-tile-emphasis m-3 hidden flex-col justify-between gap-10 p-10 @3xl/auth:flex">
          <p className="ds-label">What teams say</p>
          <figure className="flex flex-col gap-6">
            <blockquote className="ds-title">
              “We closed the books two days faster the first month. Nobody chases invoices any more.”
            </blockquote>
            <figcaption className="ds-small">
              <span className="block font-medium">Ines Okafor</span>
              <span className="text-muted-foreground">Head of finance, Kettle & Fern</span>
            </figcaption>
          </figure>
          <dl className="grid grid-cols-3 gap-4">
            {[
              { k: "Teams", v: "4,200" },
              { k: "Invoices sent", v: "1.2M" },
              { k: "Uptime", v: "99.98%" },
            ].map(({ k, v }) => (
              <div key={k}>
                <dt className="ds-label">{k}</dt>
                <dd className="ds-stat mt-1">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  );
}
