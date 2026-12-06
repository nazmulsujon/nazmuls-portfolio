import { Github, Linkedin, Facebook } from "lucide-react";
import { site } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  const social = [
    { label: "LinkedIn", href: site.linkedin, Icon: Linkedin },
    { label: "GitHub", href: site.github, Icon: Github },
    { label: "Facebook", href: site.facebook, Icon: Facebook },
  ];
  return (
    <footer className="overflow-hidden border-t border-paper/20 bg-ink pb-8 pt-10 text-paper">
      <div className="container-x">
        <p className="select-none font-display text-[22vw] font-extrabold leading-[0.8] tracking-tighter text-paper/10 md:text-[15vw]" aria-hidden>
          Nazmul.
        </p>
        <div className="mt-8 flex flex-col items-center justify-between gap-5 md:flex-row">
          <p className="font-mono text-xs text-paper/60">
            &copy; {year} {site.name}. {site.location}.
          </p>
          <ul className="flex items-center gap-3" aria-label="Social links">
            {social.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors hover:bg-lime hover:text-ink"
                >
                  <Icon size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
