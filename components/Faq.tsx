import { Plus } from "lucide-react";
import { faqs } from "@/lib/site";

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">
            Questions clients <span className="mark">ask</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border-2 border-ink bg-white p-5 transition-shadow open:shadow-pop md:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime transition-transform group-open:rotate-45" aria-hidden>
                  <Plus size={16} />
                </span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-soft md:text-base">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
