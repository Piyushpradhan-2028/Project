import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShieldHalf, Zap } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-void border-b-4 transition-colors duration-200 ${
        scrolled ? "border-edge" : "border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <span className="w-9 h-9 border-3 border-edge bg-cyan text-white flex items-center justify-center group-hover:bg-violet transition-colors" style={{ borderWidth: 3 }}>
            <Zap size={16} strokeWidth={2.5} />
          </span>
          <span className="font-display font-700 text-lg tracking-wide text-ink">
            PIYUSH<span className="text-cyan">.dev</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-display text-sm tracking-[0.15em] uppercase text-ink-dim">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-cyan transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link
            to="/admin"
            className="hud-frame flex items-center gap-2 px-4 py-2 text-xs font-display uppercase tracking-[0.15em] bg-panel text-ink"
          >
            <ShieldHalf size={14} />
            Owner Dashboard
          </Link>
        </div>

        <button
          className="md:hidden text-ink"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-void border-b-4 border-edge px-5 pb-6 pt-2">
          <ul className="flex flex-col gap-4 font-display text-sm uppercase tracking-[0.15em] text-ink-dim">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-1 hover:text-cyan transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 mt-2 text-cyan"
              >
                <ShieldHalf size={14} /> Owner Dashboard
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
