export function Footer() {
  return (
    <footer
      className="w-full"
      style={{ background: "var(--color-terminal)" }}
    >
      <div
        className="mx-auto grid gap-10 px-8 py-14 md:grid-cols-[1.6fr_1fr_1fr_1fr]"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <div>
          <div
            className="text-[22px] tracking-[-0.02em]"
            style={{
              fontFamily: "var(--font-serif)",
              color: "var(--color-paper)",
            }}
          >
            Stock<span style={{ color: "var(--color-green)" }}>Geeks</span>
          </div>
          <p
            className="mt-3 max-w-xs text-[12.5px] font-light leading-[1.65]"
            style={{ color: "rgba(246,245,240,0.55)" }}
          >
            Decoding India&rsquo;s micro &amp; smallcaps, turnarounds and special
            situations. Built for serious retail investors.
          </p>
          <div
            className="mt-4 inline-flex items-center gap-2 text-[10.5px]"
            style={{
              color: "var(--color-green)",
              fontFamily: "var(--font-mono)",
            }}
          >
            <span
              className="size-1.5 rounded-full"
              style={{
                background: "var(--color-green)",
                animation: "pulse-dot 2s ease-in-out infinite",
              }}
            />
            BSE &amp; NSE · Live
          </div>
        </div>

        <FooterCol
          heading="Platform"
          items={[
            { label: "Dashboard", href: "#dashboard" },
            { label: "Reports", href: "#reports" },
            { label: "Screener", href: "#dashboard" },
            { label: "Courses", href: "#courses" },
          ]}
        />
        <FooterCol
          heading="Company"
          items={[
            { label: "About", href: "#" },
            { label: "Newsletter", href: "#newsletter" },
            { label: "Pricing", href: "#pricing" },
            { label: "Contact", href: "#" },
          ]}
        />
        <FooterCol
          heading="Follow"
          items={[
            { label: "Twitter / X", href: "https://x.com" },
            { label: "Telegram", href: "#" },
            { label: "YouTube", href: "#" },
            { label: "LinkedIn", href: "#" },
          ]}
        />
      </div>

      <div
        className="border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div
          className="mx-auto flex flex-col gap-3 px-8 py-6 text-[10.5px] md:flex-row md:items-center md:justify-between"
          style={{
            maxWidth: "var(--container-max)",
            color: "rgba(246,245,240,0.42)",
          }}
        >
          <p style={{ fontFamily: "var(--font-mono)" }}>
            Data sourced from BSE &amp; NSE. For educational purposes only —
            not SEBI-registered investment advice.
          </p>
          <p style={{ fontFamily: "var(--font-mono)" }}>
            © 2026 Stock Geeks. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  heading,
  items,
}: {
  heading: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <div
        className="text-[10px] font-medium uppercase tracking-[0.12em]"
        style={{
          color: "rgba(246,245,240,0.42)",
          fontFamily: "var(--font-mono)",
        }}
      >
        {heading}
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((it) => (
          <li key={it.label}>
            <a
              href={it.href}
              className="group relative text-[13px] transition-colors"
              style={{ color: "rgba(246,245,240,0.78)" }}
            >
              <span>{it.label}</span>
              <span
                aria-hidden
                className="absolute -bottom-1 left-0 h-px w-0 transition-[width] duration-300 ease-out group-hover:w-full"
                style={{ background: "var(--color-green)" }}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
