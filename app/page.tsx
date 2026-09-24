import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/header";
import { JourneyEntry } from "@/components/journey-item";
import { journey } from "@/lib/content";

const links = [
  { label: "GitHub", href: "https://github.com/rutvikgupta" },
  { label: "LinkedIn", href: "https://linkedin.com/in/rutvikrgupta" },
  { label: "Resume", href: "/resume.pdf" },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <div data-reveal="" className="mb-2 flex items-center gap-4">
      <h2 className="label">{children}</h2>
      <span className="h-px flex-1 bg-white/[0.08]" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />

      <main className="mx-auto max-w-[1120px] px-6 md:px-10">
        {/* INTRO */}
        <section id="intro" className="pb-24 pt-16 md:pb-36 md:pt-28">
          <h1 className="display">
            <span className="mask-line">
              <span style={{ ["--i" as string]: 1 }}>
                Hi, <em>I&apos;m</em> Rutvik.
              </span>
            </span>
            <span className="mask-line">
              <span style={{ ["--i" as string]: 2 }}>
                <em>I build</em> systems.
              </span>
            </span>
          </h1>

          <p
            className="intro mt-10 max-w-[36rem] text-[17px] leading-[1.65] text-white/65 md:mt-12 md:text-[19px]"
            style={{ ["--i" as string]: 4 }}
          >
            Software engineer in Toronto. Right now at{" "}
            <a
              href="https://fathomhealth.co"
              target="_blank"
              rel="noopener noreferrer"
              className="link text-white/90"
            >
              Fathom Health
            </a>
            , building LLM-driven infrastructure that automates medical coding
            for US hospital networks. Off the clock: tennis, reading, biking,
            and another weekend build.
          </p>
        </section>

        {/* WORK */}
        <section id="journey" className="pb-12">
          <SectionLabel>Work</SectionLabel>
          {journey.map((item) => (
            <JourneyEntry key={item.slug} item={item} />
          ))}
        </section>

        {/* CONTACT */}
        <section id="contact" className="pb-24 pt-8 md:pb-32">
          <SectionLabel>Contact</SectionLabel>
          <div data-reveal="" className="pt-10 md:pt-14">
            <p className="text-[15px] text-white/55">
              Open to backend, data, or AI-adjacent work.
            </p>
            <a
              href="mailto:rutvikragupta@gmail.com"
              className="link mt-4 inline-flex max-w-full items-center gap-3 break-all text-[26px] font-semibold tracking-[-0.045em] text-fg sm:break-normal sm:text-[40px] md:text-[56px]"
            >
              rutvikragupta@gmail.com
            </a>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-white/55">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link inline-flex items-center gap-1 hover:text-white"
                >
                  {l.label}
                  <ArrowUpRight size={13} strokeWidth={1.5} className="arrow" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-[1120px] px-6 md:px-10">
        <div className="flex items-center justify-between border-t border-white/[0.08] py-8 font-mono text-[11px] text-white/30">
          <span>© {new Date().getFullYear()} Rutvik Gupta</span>
          <span>Toronto</span>
        </div>
      </footer>
    </>
  );
}
