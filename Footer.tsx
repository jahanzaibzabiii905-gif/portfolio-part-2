import { Github, Linkedin, Mail } from "lucide-react";

// TODO: replace with your real links
const SOCIALS = [
  { label: "GitHub", href: "https://github.com/your-username", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/your-username", icon: Linkedin },
  { label: "Email", href: "mailto:you@example.com", icon: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell flex flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="font-mono text-xs text-mist-dim">
          © {new Date().getFullYear()} Jahanzaib. Built with Next.js & Tailwind.
        </p>
        <div className="flex items-center gap-5">
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-mist-dim transition-colors hover:text-teal"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
