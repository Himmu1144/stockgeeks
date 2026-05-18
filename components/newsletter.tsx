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
      className="relative w-full overflow-hidden border-y"
      style={{
        background: "var(--color-paper-2)",
        borderColor: "var(--color-paper-3)",
      }}
    >
      {/* Animated background screensaver */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <svg className="absolute inset-0 size-full" viewBox="0 0 1200 500" fill="none" preserveAspectRatio="xMidYMid slice" style={{ opacity: 0.4 }}>
          {/* Floating envelope shapes */}
          <g>
            <animateTransform attributeName="transform" type="translate" values="0,0;60,-40;0,0" dur="14s" repeatCount="indefinite" />
            <path d="M80 120 L120 120 L120 150 L100 140 L80 150 Z" stroke="var(--color-green-deep)" strokeWidth="1" />
          </g>
          <g>
            <animateTransform attributeName="transform" type="translate" values="0,0;-40,50;0,0" dur="18s" repeatCount="indefinite" />
            <path d="M1050 80 L1090 80 L1090 110 L1070 100 L1050 110 Z" stroke="var(--color-green-deep)" strokeWidth="1" />
          </g>
          <g>
            <animateTransform attributeName="transform" type="translate" values="0,0;50,30;0,0" dur="16s" repeatCount="indefinite" />
            <path d="M200 380 L240 380 L240 410 L220 400 L200 410 Z" stroke="var(--color-ink)" strokeWidth="0.8" />
          </g>
          <g>
            <animateTransform attributeName="transform" type="translate" values="0,0;-30,-45;0,0" dur="20s" repeatCount="indefinite" />
            <path d="M950 350 L990 350 L990 380 L970 370 L950 380 Z" stroke="var(--color-ink)" strokeWidth="0.8" />
          </g>

          {/* Signal waves — top-left corner */}
          <circle cx="100" cy="80" r="30" stroke="var(--color-green-deep)" strokeWidth="0.6">
            <animate attributeName="r" values="30;120" dur="5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0" dur="5s" repeatCount="indefinite" />
          </circle>
          <circle cx="100" cy="80" r="30" stroke="var(--color-green-deep)" strokeWidth="0.6">
            <animate attributeName="r" values="30;120" dur="5s" begin="1.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0" dur="5s" begin="1.6s" repeatCount="indefinite" />
          </circle>
          {/* Signal waves — bottom-right corner */}
          <circle cx="1100" cy="420" r="30" stroke="var(--color-ink)" strokeWidth="0.5">
            <animate attributeName="r" values="30;100" dur="6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0" dur="6s" repeatCount="indefinite" />
          </circle>
          <circle cx="1100" cy="420" r="30" stroke="var(--color-ink)" strokeWidth="0.5">
            <animate attributeName="r" values="30;100" dur="6s" begin="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0" dur="6s" begin="3s" repeatCount="indefinite" />
          </circle>

          {/* Traveling dots — like emails being sent */}
          <circle cx="0" cy="200" r="2.5" fill="var(--color-green-deep)">
            <animate attributeName="cx" values="0;600" dur="7s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="7s" repeatCount="indefinite" />
          </circle>
          <circle cx="1200" cy="300" r="2.5" fill="var(--color-green-deep)">
            <animate attributeName="cx" values="1200;600" dur="8s" begin="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="8s" begin="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="100" r="2" fill="var(--color-ink)">
            <animate attributeName="cx" values="0;600" dur="9s" begin="4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;0.8;0.8;0" dur="9s" begin="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="1200" cy="400" r="2" fill="var(--color-ink)">
            <animate attributeName="cx" values="1200;600" dur="6s" begin="1s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;0.8;0.8;0" dur="6s" begin="1s" repeatCount="indefinite" />
          </circle>

          {/* @ symbols drifting */}
          <text x="300" y="100" fontSize="18" fill="var(--color-green-deep)" fontFamily="var(--font-mono)">
            @
            <animateTransform attributeName="transform" type="translate" values="0,0;30,40;0,0" dur="12s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;0.8;0.4" dur="6s" repeatCount="indefinite" />
          </text>
          <text x="850" y="420" fontSize="16" fill="var(--color-ink)" fontFamily="var(--font-mono)">
            @
            <animateTransform attributeName="transform" type="translate" values="0,0;-25,-35;0,0" dur="15s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="7s" repeatCount="indefinite" />
          </text>
          <text x="150" y="350" fontSize="14" fill="var(--color-green-deep)" fontFamily="var(--font-mono)">
            @
            <animateTransform attributeName="transform" type="translate" values="0,0;40,-20;0,0" dur="11s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0.6;0.3" dur="8s" repeatCount="indefinite" />
          </text>
          <text x="1000" y="150" fontSize="20" fill="var(--color-ink)" fontFamily="var(--font-mono)">
            @
            <animateTransform attributeName="transform" type="translate" values="0,0;-35,30;0,0" dur="13s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="9s" repeatCount="indefinite" />
          </text>

          {/* Dotted connection lines */}
          <line x1="100" y1="180" x2="500" y2="250" stroke="var(--color-green-deep)" strokeWidth="0.5" strokeDasharray="4 6">
            <animate attributeName="stroke-dashoffset" values="0;-40" dur="4s" repeatCount="indefinite" />
          </line>
          <line x1="700" y1="250" x2="1100" y2="180" stroke="var(--color-green-deep)" strokeWidth="0.5" strokeDasharray="4 6">
            <animate attributeName="stroke-dashoffset" values="0;-40" dur="4s" begin="1s" repeatCount="indefinite" />
          </line>
          <line x1="300" y1="350" x2="600" y2="280" stroke="var(--color-ink)" strokeWidth="0.4" strokeDasharray="3 5">
            <animate attributeName="stroke-dashoffset" values="0;-30" dur="5s" repeatCount="indefinite" />
          </line>
          <line x1="600" y1="280" x2="900" y2="350" stroke="var(--color-ink)" strokeWidth="0.4" strokeDasharray="3 5">
            <animate attributeName="stroke-dashoffset" values="0;-30" dur="5s" begin="2s" repeatCount="indefinite" />
          </line>
        </svg>
      </div>

      <div
        className="relative z-10 mx-auto px-8 py-20 md:py-24"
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
                className="inline-flex h-12 items-center justify-center rounded-md px-6 text-[13px] font-medium transition-colors duration-200 active:scale-[0.98] disabled:opacity-70"
                style={{
                  background: "var(--color-ink)",
                  color: "var(--color-paper)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-green-deep)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--color-ink)";
                }}
              >
                {state === "submitting" ? "Joining…" : "Get the newsletter"}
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
