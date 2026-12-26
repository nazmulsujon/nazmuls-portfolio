import { stats } from "@/lib/site";

const words = ["Next.js", "WordPress", "SEO", "AEO", "GEO", "Google Ads", "Meta Ads", "Local SEO", "Schema", "Core Web Vitals"];

export default function Proof() {
  const loop = [...words, ...words];
  return (
    <section aria-label="Results at a glance" className="border-y-2 border-ink bg-ink text-paper">
      <div className="overflow-hidden border-b border-paper/20 py-4" aria-hidden>
        <div className="flex w-max animate-marquee whitespace-nowrap font-display text-2xl font-extrabold md:text-3xl">
          {[...loop, ...loop].map((w, i) => (
            <span key={i} className="flex items-center gap-10 pr-10">
              {w}
              <span className="text-lime">&#10022;</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container-x grid grid-cols-2 gap-y-10 py-12 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="px-2 md:border-l md:border-paper/20 md:pl-8 md:first:border-l-0 md:first:pl-2">
            <p data-count className="font-display text-5xl tabular-nums font-extrabold text-lime md:text-6xl">{s.value}</p>
            <p className="mt-2 text-sm font-semibold text-paper">{s.label}</p>
            <p className="font-mono text-xs text-paper/60">{s.note}</p>
          </div>
        ))}
      </div>
      <p className="container-x pb-8 font-mono text-xs text-paper/60">
        Results from one local business website I built and optimized. Source: Google Search Console. 100% organic, no paid ads.
      </p>
    </section>
  );
}
