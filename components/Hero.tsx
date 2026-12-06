import Image from "next/image";
import { ArrowRight, Download, Mail, MapPin, MessageCircle, Search } from "lucide-react";
import { site } from "@/lib/site";
import TypedQuery from "./TypedQuery";

const chips = ["Next.js", "WordPress", "SEO", "AEO", "GEO", "Google Ads", "Meta Ads"];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      <div className="container-x grid items-center gap-14 pb-20 lg:grid-cols-[1.2fr_0.8fr] lg:pb-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-ink">
            <span className="h-2 w-2 animate-pulse rounded-full bg-wa" aria-hidden />
            AI-powered web developer and SEO specialist
          </span>

          <h1 className="mt-7 text-[2.9rem] font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            Websites that <span className="mark">rank</span> on Google
            <span className="block text-brand">&amp; get cited by AI.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base text-soft md:text-lg">
            I build fast Next.js and WordPress websites and run the SEO, AEO and GEO that gets them found, on Google and in answers from AI tools like ChatGPT,
            Gemini and Perplexity. I also run Google and Meta Ads when you want traffic sooner.
          </p>

          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-9 flex max-w-xl items-center gap-3 rounded-full border-2 border-ink bg-white p-2 pl-5 shadow-pop transition-transform hover:-translate-y-0.5"
            aria-label="Start a project on WhatsApp"
          >
            <Search size={18} className="shrink-0 text-soft" aria-hidden />
            <span className="min-w-0 flex-1 truncate font-mono text-sm text-ink md:text-base">
              <TypedQuery words={chips} />
            </span>
            <span className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-paper transition-colors group-hover:bg-brand">
              Start a project <ArrowRight size={16} />
            </span>
          </a>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#case-study" className="btn-ghost h-11">
              See the results
            </a>
            <a href={site.resume} className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-2 underline-offset-4 hover:decoration-brand">
              <Download size={14} /> Download resume
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Services">
            {chips.map((c) => (
              <li key={c} className="chip">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="rotate-[2deg] rounded-[2rem] border-2 border-ink bg-white p-3 shadow-pop">
            <div className="relative aspect-square overflow-hidden rounded-[1.4rem] bg-sand">
              <Image
                src="/images/portrait.jpg"
                alt="Nazmul Hoque, web developer and SEO specialist"
                fill
                priority
                sizes="(min-width: 1024px) 32vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="px-3 pb-3 pt-4">
              <p className="font-display text-2xl font-extrabold text-ink">{site.name}</p>
              <p className="mt-1 text-sm text-soft">Web developer and SEO specialist</p>
              <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-ink">
                <li className="flex items-center gap-2">
                  <MapPin size={15} className="text-brand" aria-hidden /> {site.location}
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle size={15} className="text-brand" aria-hidden /> {site.whatsappDisplay}
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={15} className="text-brand" aria-hidden />
                  <span className="truncate">{site.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="absolute -left-4 top-10 animate-float rounded-2xl border-2 border-ink bg-lime px-4 py-3 shadow-pop md:-left-8"
            style={{ ["--r" as string]: "-6deg" }}
          >
            <p className="font-display text-3xl font-extrabold leading-none text-ink">7.21K</p>
            <p className="mt-1 text-xs font-medium text-ink">organic clicks in 12 months</p>
          </div>
        </div>
      </div>
    </section>
  );
}
