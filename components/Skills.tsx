import { skillGroups } from "@/lib/site";

const dots = ["bg-brand", "bg-lime", "bg-wa", "bg-ink"];

export default function Skills() {
  return (
    <section id="skills" className="section border-y-2 border-ink bg-sand">
      <div className="container-x">
        <span className="eyebrow">Skills and tools</span>
        <h2 data-reveal className="section-title max-w-3xl">One toolkit for the build and the growth</h2>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {skillGroups.map((g, i) => (
            <div key={g.title} data-reveal style={{ ["--d" as string]: `${(i % 2) * 0.08}s` }} className="rounded-3xl border-2 border-ink bg-paper p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className={`h-3.5 w-3.5 rounded-full border-2 border-ink ${dots[i % dots.length]}`} aria-hidden />
                <h3 className="text-2xl font-extrabold">{g.title}</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {g.items.map((item) => (
                  <li key={item} className="rounded-full border-2 border-ink bg-white px-3.5 py-1.5 text-sm sm:px-4 font-semibold text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
