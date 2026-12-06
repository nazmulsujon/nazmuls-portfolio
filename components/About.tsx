import { experience, site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="section border-t-2 border-ink bg-white">
      <div className="container-x grid gap-14 lg:grid-cols-2">
        <div>
          <span className="eyebrow">About</span>
          <h2 className="section-title">
            Developer first, with <span className="mark">SEO in every line</span>
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed md:text-lg">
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

        <div>
          <h3 className="font-mono text-sm font-medium uppercase tracking-[0.18em] text-ink">Experience</h3>
          <ol className="mt-6 flex flex-col gap-4">
            {experience.map((e, i) => (
              <li
                key={e.org}
                data-stack="experience"
                className="origin-top rounded-2xl border-2 border-ink bg-paper p-5 will-change-transform lg:sticky"
                style={{ top: `calc(7rem + ${i * 14}px)` }}
              >
                <p className="font-mono text-xs text-soft">{e.period}</p>
                <p className="mt-1 font-display text-xl font-extrabold text-ink">
                  {e.role}, <span className="text-brand">{e.org}</span>
                </p>
                <p className="mt-2 text-sm text-soft">{e.text}</p>
                {"points" in e && e.points && (
                  <ul className="mt-3 space-y-1.5 border-t border-line pt-3 text-sm text-ink">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
