import { ArrowUpRight } from "lucide-react";
import { JourneyItem } from "@/lib/content";
import { Disclosure } from "@/components/disclosure";
import { PreviewPlayer } from "@/components/preview-player";
import { FathomPreview } from "@/components/previews/fathom-preview";
import { WhatsAppPreview } from "@/components/previews/whatsapp-preview";
import { SmartsPreview } from "@/components/previews/smarts-preview";
import { DraftKingsPreview } from "@/components/previews/draftkings-preview";
import { TDPreview } from "@/components/previews/td-preview";
import { UTSCPreview } from "@/components/previews/utsc-preview";
import { LyraPreview } from "@/components/previews/lyra-preview";

function PreviewFor({ kind }: { kind?: JourneyItem["hasPreview"] }) {
  switch (kind) {
    case "fathom":
      return <FathomPreview />;
    case "whatsapp":
      return <WhatsAppPreview />;
    case "smarts":
      return <SmartsPreview />;
    case "draftkings":
      return <DraftKingsPreview />;
    case "td":
      return <TDPreview />;
    case "utsc":
      return <UTSCPreview />;
    case "lyra":
      return <LyraPreview />;
    default:
      return null;
  }
}

export function JourneyEntry({ item }: { item: JourneyItem }) {
  const accent = item.theme.accent;

  return (
    <article
      id={item.slug}
      className="grid gap-8 border-t border-white/[0.08] py-12 first-of-type:border-t-0 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16"
      style={{ ["--entry-accent" as string]: accent }}
    >
      <div data-reveal="">
        <div className="label flex flex-wrap items-center gap-x-3 gap-y-1">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: accent }}
          />
          <span>{item.dates}</span>
          {item.location ? (
            <span className="text-white/30">{item.location}</span>
          ) : null}
        </div>

        <h3 className="mt-5 text-[26px] font-semibold leading-[1.05] tracking-[-0.04em] text-fg md:text-[32px]">
          {item.title}
        </h3>

        <a
          href={item.orgUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link mt-2 inline-flex items-center gap-1 text-[16px] text-white/55 hover:text-white"
        >
          {item.org}
          <ArrowUpRight size={14} strokeWidth={1.5} className="arrow" />
        </a>

        <p className="mt-6 max-w-[34rem] text-[15px] leading-[1.7] text-white/70">
          {item.blurb}
        </p>

        {item.highlight ? (
          <Disclosure label={item.highlight.title}>
            {item.highlight.description}
          </Disclosure>
        ) : null}

        <p className="mt-6 font-mono text-[11px] leading-[1.9] text-white/35">
          {item.stack.join("  /  ")}
        </p>

        {item.featuredLinks?.length ? (
          <div className="mt-4 flex gap-5 text-[14px] text-white/70">
            {item.featuredLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex items-center gap-1 capitalize hover:text-white"
              >
                {link.label}
                <ArrowUpRight size={13} strokeWidth={1.5} className="arrow" />
              </a>
            ))}
          </div>
        ) : null}
      </div>

      <div
        data-reveal=""
        style={{ ["--delay" as string]: "120ms" }}
        className="lg:pt-1"
      >
        <PreviewPlayer>
          <PreviewFor kind={item.hasPreview} />
        </PreviewPlayer>
      </div>
    </article>
  );
}
