"use client";

import { useState } from "react";

// Beehiiv-ready newsletter signup.
// For Wave 1 launch:
//   Replace the form action / endpoint with the Beehiiv publication's
//   custom-form endpoint, OR swap this entire form for a Beehiiv embed iframe.
// The current implementation captures locally and shows a success state
// so the rest of the page can demo cleanly even before Beehiiv is wired up.
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "submitting" | "done">("idle");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || state !== "idle") return;
    setState("submitting");
    // TODO(launch): replace with real Beehiiv submission.
    setTimeout(() => setState("done"), 700);
  };

  return (
    <section
      id="newsletter"
      className="relative w-full border-y"
      style={{
        background: "var(--color-paper-2)",
        borderColor: "var(--color-paper-3)",
      }}
    >
      <div
        className="mx-auto px-8 py-20 md:py-24"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <div className="mx-auto max-w-xl text-center">
          <div
            className="text-[10.5px] font-medium uppercase tracking-[0.12em]"
            style={{ color: "var(--color-green-deep)" }}
          >
            The weekly intel
          </div>
          <h2
            className="mt-3 text-[clamp(28px,3.6vw,40px)] font-normal leading-[1.1] tracking-[-0.02em] text-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Friday, before <em className="italic">the street wakes up.</em>
          </h2>
          <p
            className="mt-4 text-[14px] font-light"
            style={{ color: "var(--color-ink-2)" }}
          >
            One short email a week: the insider clusters, special situations and
            smallcap signals worth your attention. No tips, no fluff.
          </p>

          {state !== "done" ? (
            <form
              onSubmit={onSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="h-12 flex-1 rounded-md border px-4 text-[14px] outline-none transition-[border-color,box-shadow] focus:border-[color:var(--color-ink)] focus:shadow-[0_0_0_3px_rgba(13,138,51,0.18)]"
                style={{
                  background: "var(--color-paper)",
                  borderColor: "var(--color-paper-3)",
                  color: "var(--color-ink)",
                }}
              />
              <button
                type="submit"
                disabled={state === "submitting"}
                className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md px-6 text-[13px] font-medium transition-transform active:scale-[0.98] disabled:opacity-70"
                style={{
                  background: "var(--color-ink)",
                  color: "var(--color-paper)",
                }}
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -z-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
                  style={{ background: "var(--color-green-deep)" }}
                />
                <span className="relative z-10">
                  {state === "submitting" ? "Joining…" : "Get the newsletter"}
                </span>
              </button>
            </form>
          ) : (
            <div
              className="mx-auto mt-8 max-w-md rounded-md border px-5 py-4 text-[13px]"
              style={{
                background: "var(--color-paper)",
                borderColor: "rgba(13,138,51,0.35)",
                color: "var(--color-ink-2)",
              }}
            >
              <span style={{ color: "var(--color-green-deep)" }}>
                You&rsquo;re in.
              </span>{" "}
              Check your inbox to confirm — the first issue lands this Friday.
            </div>
          )}

          <p
            className="mt-4 text-[11px]"
            style={{ color: "var(--color-ink-3)" }}
          >
            Free forever. Unsubscribe in one click.
          </p>
        </div>
      </div>
    </section>
  );
}
