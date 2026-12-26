import { steps } from "@/lib/site";

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container-x">
        <div className="text-center sm:text-left">
          <span className="eyebrow">How we work</span>
          <h2 data-reveal className="section-title max-w-3xl">
            A simple process, <span className="mark">no surprises</span>
          </h2>
        </div>

        <ol className="relative mt-12 grid gap-0 sm:mt-16 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-6">
          {steps.map((p, i) => (
            <li key={p.step} data-reveal style={{ ["--d" as string]: `${i * 0.12}s` }} className="relative flex flex-col items-center text-center sm:items-start sm:text-left">
              <span
                className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink font-mono text-sm font-semibold ${
                  i === steps.length - 1 ? "bg-lime" : "bg-white"
                }`}
              >
                {p.step}
              </span>
              <h3 className="mt-6 text-2xl font-extrabold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-soft md:text-base">{p.text}</p>
              {i < steps.length - 1 && (
                <span className="bar absolute left-12 top-6 hidden w-[calc(100%-1.5rem)] border-t-2 border-dashed border-ink/40 lg:block" aria-hidden />
              )}
              {i < steps.length - 1 && (
                <span className="mt-7 flex flex-col items-center sm:hidden" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                  <span className="h-14 border-l-2 border-ink" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
