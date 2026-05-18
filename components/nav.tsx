import Link from "next/link";

export function Nav() {
  return (
    <nav
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{ borderColor: "var(--color-paper-3)", background: "rgba(246,245,240,0.88)" }}
    >
      <div
        className="mx-auto flex h-14 items-center justify-between px-8"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <Link href="/" className="flex items-center gap-2 select-none">
          <svg width="20" height="20" viewBox="0 0 28 28" fill="none" aria-hidden>
            <path
              d="M5 8 L11.5 19 L14 15.5 L16.5 19 L23 8"
              stroke="var(--color-green-deep)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className="text-[15px] font-bold tracking-[0.06em]"
            style={{ color: "var(--color-ink)" }}
          >
            STOCK<span style={{ color: "var(--color-green-deep)" }}>GEEKS</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <NavLink href="#dashboard">Dashboard</NavLink>
          <NavLink href="#reports">Reports</NavLink>
          <NavLink href="#courses">Courses</NavLink>
          <NavLink href="#pricing">Pricing</NavLink>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#newsletter"
            className="hidden h-9 items-center rounded-md border px-4 text-[12.5px] font-medium transition-all duration-200 hover:border-[color:var(--color-ink)] hover:text-[color:var(--color-ink)] hover:shadow-[0_2px_8px_-2px_rgba(13,13,15,0.12)] active:scale-[0.96] sm:inline-flex"
            style={{ borderColor: "var(--color-paper-3)", color: "var(--color-ink-2)" }}
          >
            Log in
          </a>
          <a
            href="#newsletter"
            className="nav-cta inline-flex h-9 items-center rounded-md px-4 text-[12.5px] font-medium transition-colors duration-200 active:scale-[0.97]"
          >
            Start free →
          </a>
        </div>
      </div>
      <style>{`
        .nav-cta {
          background: var(--color-ink);
          color: var(--color-paper);
        }
        .nav-cta:hover {
          background: var(--color-green-deep);
        }
      `}</style>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="group relative text-[13px] font-medium transition-colors"
      style={{ color: "var(--color-ink-2)" }}
    >
      <span className="transition-colors duration-200 group-hover:text-[color:var(--color-ink)]">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute -bottom-1 left-0 h-[1.5px] w-0 rounded-full transition-[width] duration-300 ease-out group-hover:w-full"
        style={{ background: "var(--color-green-deep)" }}
      />
    </a>
  );
}
