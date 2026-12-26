import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { projects, site } from "@/lib/site";

function host(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="container-x">
        <span className="eyebrow">Selected work</span>
        <h2 data-reveal className="section-title max-w-3xl">
          Websites, web apps and tools <span className="mark">I have built</span>
        </h2>
        <p className="section-lead">Live projects you can open and try. More on GitHub.</p>

        <ol className="mt-14 flex flex-col gap-6">
          {projects.map((p, index) => {
            const hasCaseStudy = p.featured;
            return (
              <li key={p.name} data-stack="work" className="stack-card origin-top" style={{ ["--i" as string]: index }}>
                <article className="group relative grid grid-cols-1 gap-6 rounded-[1.5rem] border-2 border-ink bg-white p-5 transition-shadow duration-200 hover:shadow-pop sm:rounded-[2rem] md:p-7 lg:min-h-[32rem] xl:min-h-[30rem] lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-10">
                  <span aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] bg-ink opacity-[calc(var(--p,0)*0.14)]" />
                  <div className={`min-w-0 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink font-mono text-xs font-medium text-lime">{index + 1}</span>
                      <p className="min-w-0 max-w-full truncate font-mono text-xs text-soft">
                        {host(p.live)} <span aria-hidden>&rsaquo;</span> {p.kind}
                      </p>
                      {hasCaseStudy && <span className="rounded-full bg-lime px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-ink">Case study</span>}
                    </div>

                    <h3 className="mt-4 break-words text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl">
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="-my-2 inline-block py-2 underline decoration-brand decoration-[3px] underline-offset-[6px] hover:text-brand">
                        {p.name}
                      </a>
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-soft md:text-base">{p.text}</p>
                    {p.useCase && (
                      <p className="mt-3 text-sm leading-relaxed text-soft md:text-base">
                        <strong className="font-semibold text-ink">Use case:</strong> {p.useCase}
                      </p>
                    )}

                    <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${p.name} technologies`}>
                      {p.tech.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-3 [&>a]:flex-1 [&>a]:whitespace-nowrap sm:[&>a]:flex-none">
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary h-11 px-5">
                        {p.liveLabel ?? "Live site"} <ArrowUpRight size={14} />
                      </a>
                      {hasCaseStudy && (
                        <a href="#case-study" className="btn-ghost h-11 px-5">
                          Read the case study
                        </a>
                      )}
                      {p.code && (
                        <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn-ghost h-11 px-5">
                          <Github size={14} /> Code
                        </a>
                      )}
                    </div>
                  </div>

                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden
                    className={`relative block min-w-0 overflow-hidden rounded-2xl border-2 border-ink bg-sand ${index % 2 === 1 ? "lg:order-1" : ""}`}
                  >
                    <div className="flex items-center gap-1.5 border-b-2 border-ink bg-paper px-3 py-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                      <span className="ml-2 truncate rounded-full bg-white px-3 py-0.5 font-mono text-[10px] text-soft">{host(p.live)}</span>
                    </div>
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={p.image}
                        alt={`${p.name} preview`}
                        fill
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </a>
                </article>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 text-center">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <Github size={16} /> More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
