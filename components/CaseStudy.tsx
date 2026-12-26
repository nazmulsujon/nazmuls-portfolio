import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { caseStudy } from "@/lib/site";

export default function CaseStudy() {
  return (
    <section id="case-study" className="section border-y-2 border-ink bg-ink text-paper">
      <div className="container-x">
        <span className="eyebrow !text-lime before:!bg-lime">{caseStudy.tag}</span>
        <h2 data-reveal className="section-title max-w-4xl !text-paper">{caseStudy.title}</h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-2xl text-base text-paper/75 md:text-lg">{caseStudy.intro}</p>
          <a
            href={caseStudy.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            {caseStudy.liveLabel} <ArrowUpRight size={14} />
          </a>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border-2 border-paper/25 bg-paper/25 lg:grid-cols-4">
          {caseStudy.results.map((r) => (
            <div key={r.label} className="bg-ink p-6 md:p-8">
              <dt className="sr-only">{r.label}</dt>
              <dd data-count className="font-display text-3xl tabular-nums font-extrabold text-lime md:text-5xl">{r.value}</dd>
              <p className="mt-2 text-xs leading-snug text-paper/70 md:text-sm">{r.label}</p>
            </div>
          ))}
        </dl>

        <div className="mt-14">
          <h3 className="font-mono text-sm font-medium uppercase tracking-[0.18em] !text-lime">Same 3 months, a year apart</h3>
          <div className="mt-6 grid gap-10 md:grid-cols-2">
            {caseStudy.growth.map((g) => (
              <div key={g.label} data-reveal>
                <p className="font-display text-2xl font-extrabold text-paper">{g.label}</p>
                {[
                  { year: "2025", value: g.before, size: g.from / g.to, tone: "bg-paper/50" },
                  { year: "2026", value: g.after, size: 1, tone: "bg-lime" },
                ].map((b) => (
                  <div key={b.year} className="mt-4 grid grid-cols-[2.75rem_1fr_4.5rem] items-center gap-3">
                    <span className="font-mono text-sm text-paper/70">{b.year}</span>
                    <span className="h-9 md:h-11" aria-hidden>
                      <span className={`bar block h-full rounded-md ${b.tone}`} style={{ width: `${b.size * 100}%` }} />
                    </span>
                    <span className="font-display text-2xl font-extrabold tabular-nums text-paper">{b.value}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h3 className="font-mono text-sm font-medium uppercase tracking-[0.18em] !text-lime">What I did</h3>
            <ol className="mt-6 space-y-5">
              {caseStudy.did.map((d, i) => (
                <li key={d} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-lime font-mono text-xs text-lime">{i + 1}</span>
                  <span className="text-base leading-relaxed text-paper/85">{d}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="min-w-0 space-y-6">
            <figure className="overflow-hidden rounded-2xl border-2 border-paper/30 bg-white">
              <div className="overflow-x-auto">
              <Image
                src="/case-studies/organic-12-months.png"
                alt="Google Search Console chart showing 7.21K clicks, 415K impressions and an average position of 9.8 over 12 months"
                width={1519}
                height={470}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="h-auto w-full min-w-[560px] sm:min-w-0"
              />
              </div>
              <figcaption className="border-t-2 border-paper/30 bg-ink px-4 py-2 font-mono text-xs text-paper/70">Last 12 months, organic search <span className="sm:hidden">(swipe to see the full chart)</span></figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border-2 border-paper/30 bg-white">
              <div className="overflow-x-auto">
              <Image
                src="/case-studies/year-on-year.png"
                alt="Search Console comparison: clicks grew from 232 to 1.64K and impressions from 8.98K to 105K versus the same period a year earlier"
                width={778}
                height={456}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="h-auto w-full min-w-[560px] sm:min-w-0"
              />
              </div>
              <figcaption className="border-t-2 border-paper/30 bg-ink px-4 py-2 font-mono text-xs text-paper/70">
                Same 3 months, a year apart (dashed line = previous year)
              </figcaption>
            </figure>
          </div>
        </div>

        <p className="mt-10 font-mono text-xs text-paper/60">{caseStudy.note}</p>
      </div>
    </section>
  );
}
