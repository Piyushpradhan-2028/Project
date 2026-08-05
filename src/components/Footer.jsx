import { FileText, Mail, Zap } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
export default function Footer() {
  return (
    <footer id="contact" className="border-t border-edge bg-panel/40 mt-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded-md border border-cyan/50 flex items-center justify-center text-cyan">
                <Zap size={14} strokeWidth={2.5} />
              </span>
              <span className="font-display font-700 text-lg text-ink">
                PIYUSH<span className="text-cyan">.dev</span>
              </span>
            </div>
            <p className="text-ink-dim text-sm leading-relaxed max-w-xs">
              Computer Science Engineering student building AI, web and IoT
              projects — one deploy at a time.
            </p>
          </div>

          <div>
            <h4 className="font-display uppercase tracking-[0.15em] text-xs text-cyan mb-4">
              Get in touch
            </h4>
            <ul className="space-y-3 text-sm text-ink-dim">
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-ink-faint" />
                <a href="mailto:piyush@example.com" className="hover:text-cyan transition-colors">
                  piyushboss892@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FaGithub size={15} className="text-ink-faint" />
                <a
                  href="https://github.com/Piyushpradhan-2028"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan transition-colors"
                >
                  github.com/piyush
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FaLinkedin size={15} className="text-ink-faint" />
                <a
                  href="https://www.linkedin.com/in/piyush-pradhan-8b6093303/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan transition-colors"
                >
                  linkedin.com/in/piyush
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display uppercase tracking-[0.15em] text-xs text-cyan mb-4">
              Links
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hud-frame inline-flex items-center gap-2 w-fit px-4 py-2 border border-edge hover:border-coral/60 hover:text-coral transition-colors"
              >
                <FileText size={14} /> resume 
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-edge/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-faint font-mono">
          <span>© {new Date().getFullYear()} Piyush Pradhan. All projects self-built.</span>
          <span>Crafted with React · Tailwind · Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
