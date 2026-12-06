import { experience, site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="section border-t-2 border-ink bg-white">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="eyebrow">About</span>
            <h2 className="section-title">
              Developer first, with <span className="mark">SEO in every line</span>
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed md:text-lg">
            <p>
              I&apos;m Nazmul, a web developer and SEO specialist based in {site.location}. I started in front-end and full-stack development, then moved deeper into search
              because a website that nobody finds does not help the business that paid for it.
            </p>
            <p>
              Today I combine both: I build with Next.js and WordPress, and I run technical SEO, local SEO, AEO and GEO so the site is found on Google and understood by AI tools. I also
              set up Google and Meta Ads when a client wants traffic sooner.
            </p>
            <p>I am studying for a BSc in Computer Science and Engineering at Alhaz Mokbul Hossain University College, Dhaka.</p>
          </div>
        </div>

        <h3 className="mt-20 font-mono text-sm font-medium uppercase tracking-[0.18em] text-ink">Experience</h3>
        <ol className="mt-6 flex flex-col gap-4">
          {experience.map((e, i) => (
            <li
              key={e.org}
              data-stack="experience"
              className="relative origin-top rounded-2xl border-2 border-ink bg-paper p-5 will-change-transform md:p-7 lg:sticky lg:grid lg:min-h-[25rem] xl:min-h-[22rem] lg:grid-cols-[0.6fr_1.4fr] lg:items-center lg:gap-10"
              style={{ top: `calc(7rem + ${i * 14}px)` }}
            >
              <span aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] bg-ink opacity-[calc(var(--p,0)*0.14)]" />
              <div>
                <p className="font-mono text-xs text-soft">{e.period}</p>
                <p className="mt-2 font-display text-2xl font-extrabold leading-tight text-ink">{e.role}</p>
                <p className="mt-1 font-display text-xl font-extrabold text-brand">{e.org}</p>
              </div>
              <div className="mt-4 lg:mt-0">
                <p className="text-sm text-soft">{e.text}</p>
                {"points" in e && e.points && (
                  <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm text-ink">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
