import Image from "next/image";
import { ArrowRight, Download, Mail, MapPin, MessageCircle, Search } from "lucide-react";
import { site } from "@/lib/site";
import Tilt from "./Tilt";
import TypedQuery from "./TypedQuery";

const chips = ["Next.js", "WordPress", "SEO", "AEO", "GEO", "Google Ads", "Meta Ads"];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-32 xl:pt-36">
      <div className="container-x grid items-center gap-12 pb-16 lg:grid-cols-[1.2fr_0.8fr] lg:pb-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-3 py-1.5 font-mono text-[0.6875rem] font-medium uppercase text-ink sm:px-4 sm:text-xs sm:tracking-wider">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-wa" aria-hidden />
            <span className="max-[359px]:hidden">AI-powered</span> web developer and SEO specialist
          </span>

          <h1 className="rise mt-6 text-[clamp(2rem,0.9rem+6.4vw,4.4rem)] font-extrabold [text-wrap:balance] leading-[1] tracking-tight lg:text-[clamp(3.2rem,5vw,4.4rem)]">
            Websites that <span className="mark sweep">rank</span> on Google
            <span className="block text-brand">&amp; get cited by AI.</span>
          </h1>

          <p style={{ ["--d" as string]: "0.08s" }} className="rise mt-6 max-w-xl text-base text-soft md:text-lg">
            I build fast Next.js and WordPress websites and run the SEO, AEO and GEO that gets them found, on Google and in answers from AI tools like ChatGPT,
            Gemini and Perplexity. I also run Google and Meta Ads when you want traffic sooner.
          </p>

          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ ["--d" as string]: "0.16s" }}
            className="rise group mt-8 flex max-w-xl items-center gap-3 rounded-full border-2 border-ink bg-white p-2 pl-5 shadow-pop transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            aria-label="Start a project on WhatsApp"
          >
            <Search size={18} className="shrink-0 text-soft" aria-hidden />
            <span className="min-w-0 flex-1 truncate font-mono text-sm text-ink md:text-base">
              <TypedQuery words={chips} />
            </span>
            <span className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-paper transition-colors sm:px-5 group-hover:bg-brand">
              Start a project <ArrowRight size={16} />
            </span>
          </a>

          <div style={{ ["--d" as string]: "0.24s" }} className="rise mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#case-study" className="btn-ghost h-11">
              See the results
            </a>
            <a href={site.resume} className="inline-flex h-11 items-center gap-2 text-sm font-semibold text-ink underline decoration-2 underline-offset-4 hover:decoration-brand">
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

        <div style={{ ["--d" as string]: "0.2s" }} className="rise relative mx-auto w-full max-w-sm lg:max-w-none">
          <Tilt>
          <div className="rounded-[2rem] border-2 border-ink bg-white p-3 shadow-pop">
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
          </Tilt>

          <div
            className="pointer-events-none absolute -left-2 sm:-left-4 top-10 animate-float rounded-2xl border-2 border-ink bg-lime px-4 py-3 shadow-pop md:-left-8"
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
