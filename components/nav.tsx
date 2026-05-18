import Link from "next/link";

export function Nav() {
  return (
    <nav
      className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-paper-3 bg-paper/85 px-8 backdrop-blur-md"
      style={{ borderColor: "var(--color-paper-3)", background: "rgba(246,245,240,0.82)" }}
    >
      <Link href="/" className="select-none">
        <span
          className="font-serif text-[22px] leading-none tracking-[-0.02em] text-ink"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Stock
          <span style={{ color: "var(--color-green-deep)" }}>Geeks</span>
        </span>
      </Link>

      <div className="hidden items-center gap-6 md:flex">
        <NavLink href="#dashboard">Dashboard</NavLink>
        <NavLink href="#reports">Reports</NavLink>
        <NavLink href="#courses">Courses</NavLink>
        <NavLink href="#pricing">Pricing</NavLink>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="hidden h-8 rounded-md border px-3 text-[12px] text-ink-2 transition-colors hover:text-ink sm:inline-flex sm:items-center"
          style={{ borderColor: "var(--color-paper-3)", color: "var(--color-ink-2)" }}
        >
          Log in
        </button>
        <a
          href="#newsletter"
          className="group relative inline-flex h-8 items-center overflow-hidden rounded-md px-4 text-[12px] font-medium text-paper transition-transform active:scale-[0.97]"
          style={{ background: "var(--color-ink)", color: "var(--color-paper)" }}
        >
          <span
            aria-hidden
            className="absolute inset-0 -z-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
            style={{ background: "var(--color-green-deep)" }}
          />
          <span className="relative z-10">Start free →</span>
        </a>
      </div>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="group relative text-[13px] transition-colors"
      style={{ color: "var(--color-ink-2)" }}
    >
      <span className="transition-colors group-hover:text-[color:var(--color-ink)]">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute -bottom-1 left-0 h-px w-0 transition-[width] duration-300 ease-out group-hover:w-full"
        style={{ background: "var(--color-green-deep)" }}
      />
    </a>
  );
}
