import Link from "next/link";

const nav = [
  { href: "/#journey", label: "Work" },
  { href: "/#contact", label: "Contact" },
  { href: "/resume.pdf", label: "Resume", external: true },
];

export function Header() {
  return (
    <header className="intro relative z-10">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-6 py-6 md:px-10 md:py-8">
        <Link
          href="/"
          aria-label="Rutvik Gupta — home"
          className="text-[14px] font-semibold tracking-[-0.02em] text-white/90"
        >
          Rutvik Gupta
        </Link>

        <nav className="flex items-center gap-6 text-[14px] text-white/55">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              {...(item.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="link transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
