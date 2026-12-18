"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";

type LaunchGateProps = {
  /** Launch moment as an ISO string with offset, e.g. 2026-12-20T12:00:00-06:00 */
  launchAt: string;
  /** Shown before launch under the countdown, e.g. "Sunday, Dec 20 at 12 PM CST" */
  launchLabel: string;
  /** Shown once the launch moment has passed (the size picker). */
  children: ReactNode;
};

function parts(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

/**
 * Before launchAt: countdown + email signup. After: children (size buttons).
 * Switches on its own in the visitor's browser, so no redeploy is needed.
 */
export default function LaunchGate({ launchAt, launchLabel, children }: LaunchGateProps) {
  const launchMs = new Date(launchAt).getTime();
  // null until mounted, so the server render and first client render match.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    // ?launched=1 shows the after-launch view early, for checking the page.
    if (new URLSearchParams(window.location.search).get("launched") === "1") {
      setNow(Number.MAX_SAFE_INTEGER);
      return;
    }
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now !== null && now >= launchMs) return <>{children}</>;

  const p = parts(now === null ? 0 : launchMs - now);
  const cells: [number, string][] = [
    [p.days, "Days"],
    [p.hours, "Hours"],
    [p.minutes, "Minutes"],
    [p.seconds, "Seconds"],
  ];

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.22em] font-semibold text-forest mb-3">
        Drops {launchLabel}
      </p>
      <div className="grid grid-cols-4 gap-2 mb-8 max-w-sm" aria-live="off">
        {cells.map(([value, label]) => (
          <div
            key={label}
            className="rounded-sm border border-forest/20 bg-white px-2 py-3 text-center"
          >
            <div className="font-display text-3xl text-forest tabular-nums">
              {now === null ? "--" : String(value).padStart(2, "0")}
            </div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-charcoal-muted mt-1">
              {label}
            </div>
          </div>
        ))}
      </div>
      <MerchSignupForm />
    </div>
  );
}

// MailerLite embedded form "Korra & Iroh Tee Launch" (account 2294006). Public
// endpoint, no API key on the site. The form has double opt-in on.
const MAILERLITE_FORM_URL =
  "https://assets.mailerlite.com/jsonp/2294006/forms/207131893530887833/subscribe";

function MerchSignupForm() {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    const body = new FormData();
    body.append("fields[email]", email);
    body.append("ml-submit", "1");
    body.append("anticsrf", "true");
    try {
      const res = await fetch(MAILERLITE_FORM_URL, { method: "POST", body });
      const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
      if (res.ok && json?.success) return setState("done");
    } catch {
      // fall through
    }
    setState("error");
  }

  if (state === "done") {
    return (
      <div className="max-w-md">
        <p className="text-forest font-semibold">Almost there. Check your inbox.</p>
        <p className="text-sm font-light text-charcoal-muted mt-1">
          We sent you an email to confirm your signup. Confirm it and you&apos;ll
          hear the moment the shirts drop.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md">
      <p className="text-forest font-semibold mb-1">Get an email when it drops</p>
      <p className="text-sm font-light text-charcoal-muted mb-3">
        ItOnly 35 shirts. Leave your email and you&apos;ll hear first.apos;s a limited run. Leave your email and youOnly 35 shirts. Leave your email and you&apos;ll hear first.apos;ll hear first.
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          aria-label="Email"
          className="flex-1 px-4 py-3 border border-offwhite-soft rounded-sm text-sm text-charcoal bg-white placeholder:text-charcoal-muted focus:outline-none focus:border-forest"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="whitespace-nowrap px-6 py-3 rounded-sm bg-gold text-forest text-sm font-semibold tracking-wide hover:bg-gold-light transition-colors disabled:opacity-60"
        >
          {state === "loading" ? "Saving…" : "Notify me"}
        </button>
      </div>
      {state === "error" && (
        <p className="text-sm text-red-600 font-light mt-2">
          That didn&apos;t go through. Check your email address and try again.
        </p>
      )}
    </form>
  );
}
