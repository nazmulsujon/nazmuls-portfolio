import { steps } from "@/lib/site";

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container-x">
        <span className="eyebrow">How we work</span>
        <h2 className="section-title max-w-3xl">
          A simple process, <span className="mark">no surprises</span>
        </h2>

        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span className="absolute left-0 right-0 top-6 hidden border-t-2 border-dashed border-ink/40 lg:block" aria-hidden />
          {steps.map((p, i) => (
            <li key={p.step} className="relative">
              <span
                className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink font-mono text-sm font-semibold ${
                  i === steps.length - 1 ? "bg-lime" : "bg-white"
                }`}
              >
                {p.step}
              </span>
              <h3 className="mt-6 text-2xl font-extrabold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-soft md:text-base">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
