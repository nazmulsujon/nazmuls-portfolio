import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/site";

// which option the contact form should preselect, in the order of `services`
const asks = ["New website (Next.js)", "WordPress website", "Website and SEO", "SEO, AEO and GEO", "SEO, AEO and GEO", "Google and Meta Ads"];
const tones = ["bg-lime", "bg-white", "bg-brand text-white", "bg-sand", "bg-white", "bg-lime"];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <div data-reveal className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <span className="eyebrow">What I do</span>
            <h2 className="section-title">
              Build it right, then <span className="mark">get it found</span>
            </h2>
          </div>
          <p className="text-base text-soft md:text-lg">
            One person for the website and the search growth, so design, code and SEO work together instead of being fixed separately later.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const dark = tones[i % tones.length].includes("text-white");
            return (
              <article
                key={s.title}
                data-reveal
                style={{ ["--d" as string]: `${(i % 3) * 0.07}s` }}
                className={`service group relative flex flex-col rounded-3xl border-2 border-ink p-6 sm:p-7 ${tones[i % tones.length]} ${
                  i === 0 ? "lg:col-span-2" : i === services.length - 1 ? "lg:col-span-3" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm font-medium">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
                </div>
                <h3 className={`mt-8 text-3xl font-extrabold leading-tight ${dark ? "text-white" : "text-ink"}`}>{s.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed md:text-base ${dark ? "text-white/85" : "text-ink/75"}`}>{s.text}</p>
                <ul className="mb-7 mt-6 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${dark ? "border-white/40 text-white" : "border-ink/30 bg-white/60 text-ink"}`}
                    >
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  data-service={asks[i]}
                  className={`mt-auto inline-flex items-center gap-2 text-sm font-semibold underline decoration-2 underline-offset-4 after:absolute after:inset-0 after:rounded-[inherit] ${dark ? "text-white" : "text-ink"}`}
                >
                  Ask about {s.title === "SEO" || s.title === "AEO" || s.title === "GEO" ? s.title : s.title.replace(/ (websites|development)$/, "")}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
