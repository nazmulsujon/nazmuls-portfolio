import { Github, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="section border-t-2 border-ink bg-ink text-paper">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="eyebrow !text-lime before:!bg-lime">Contact</span>
          <h2 data-reveal className="section-title !text-paper">
            Let&apos;s talk about <span className="text-lime">your project</span>
          </h2>
          <p className="mt-6 max-w-lg text-base text-paper/75 md:text-lg">
            Tell me about your business and what you want to achieve. I reply by email with a few questions, then a scope and a quote.
          </p>

          <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-wa mt-8 !border-paper max-sm:w-full max-sm:px-4">
            <MessageCircle size={18} /> WhatsApp {site.whatsappDisplay}
          </a>

          <ul className="mt-8 text-sm">
            <li className="flex min-h-11 items-center gap-3">
              <Mail size={18} className="text-lime" aria-hidden />
              <a className="inline-flex min-h-11 items-center break-all hover:text-lime" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3">
              <Linkedin size={18} className="text-lime" aria-hidden />
              <a className="inline-flex min-h-11 items-center break-all hover:text-lime" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3">
              <Github size={18} className="text-lime" aria-hidden />
              <a className="inline-flex min-h-11 items-center break-all hover:text-lime" href={site.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3">
              <MapPin size={18} className="text-lime" aria-hidden />
              <span>{site.location}. Working with clients worldwide.</span>
            </li>
          </ul>
        </div>

        <form className="space-y-4 rounded-[2rem] border-2 border-paper bg-paper p-6 text-ink md:p-8" action={`https://formsubmit.co/${site.email}`} method="POST">
          <input type="hidden" name="_subject" value="New project enquiry from the portfolio" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold text-ink">
                Your name
              </label>
              <input id="name" name="name" type="text" required className="input" placeholder="Jane Doe" autoComplete="name" />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-ink">
                Your email
              </label>
              <input id="email" name="email" type="email" required className="input" placeholder="you@company.com" autoComplete="email" />
            </div>
          </div>
          <div>
            <label htmlFor="service" className="mb-2 block text-sm font-semibold text-ink">
              What do you need?
            </label>
            <select id="service" name="service" className="input" defaultValue="Website and SEO">
              <option>Website and SEO</option>
              <option>New website (Next.js)</option>
              <option>WordPress website</option>
              <option>SEO, AEO and GEO</option>
              <option>Google and Meta Ads</option>
              <option>Something else</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-semibold text-ink">
              Project details
            </label>
            <textarea id="message" name="message" required className="textarea" placeholder="Your business, your website link, and what you want to achieve." />
          </div>
          <button type="submit" className="btn-primary w-full sm:w-auto">
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
