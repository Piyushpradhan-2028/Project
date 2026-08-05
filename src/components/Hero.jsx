import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Code2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const TICKER_ITEMS = [
  "AI PROJECTS", "WEB APPS", "IOT EXPERIMENTS", "OPEN TO WORK",
  "B.TECH CSE", "SHIPPED, NOT SIMULATED",
];

export default function Hero() {
  return (
    <section id="home" className="relative pt-24 pb-0 overflow-hidden bg-void border-b-4 border-edge">
      <div className="absolute inset-0 bg-grid-fade pointer-events-none opacity-40" />

      {/* flat brutalist accent blocks — no blur, just solid shapes */}
      <div className="absolute top-24 right-6 w-28 h-28 bg-acid border-4 border-edge rotate-12 hidden lg:block" />
      <div className="absolute bottom-40 left-4 w-16 h-16 bg-violet border-4 border-edge -rotate-6 hidden lg:block" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-2 gap-10 items-end pb-10">
        {/* Left: copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="pt-6"
        >
          <div className="hud-frame stamp inline-flex items-center gap-2 px-3 py-1.5 bg-acid text-ink text-xs font-mono font-bold uppercase tracking-[0.15em] mb-8">
            <Sparkles size={12} /> Available for opportunities
          </div>

          <h1 className="font-display uppercase text-[15vw] leading-[0.85] sm:text-6xl lg:text-[5.2rem] tracking-tight text-ink">
            Hi, I'm
            <br />
            <span className="text-glow bg-cyan text-white px-2 inline-block mt-2">
              Piyush
            </span>
            <br />
            Pradhan
          </h1>

          <p className="mt-7 font-display uppercase text-lg sm:text-xl text-ink border-l-4 border-edge pl-4">
            Computer Science Engineering Student &amp; Developer
          </p>

          <p className="mt-5 max-w-lg text-ink-dim leading-relaxed font-medium">
            I build things and ship them — AI tools, full-stack apps and IoT
            experiments, no polished-tutorial fluff. Explore what's actually
            live below.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="https://piyush-prh.netlify.app/"
              className="hud-frame group inline-flex items-center gap-2 px-6 py-3.5 bg-cyan text-white font-display uppercase tracking-[0.05em] text-sm"
            >
              Explore My Profile portfolio
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://github.com/Piyushpradhan-2028"
              target="_blank"
              rel="noopener noreferrer"
              className="hud-frame inline-flex items-center gap-2 px-6 py-3.5 bg-panel text-ink font-display uppercase tracking-[0.05em] text-sm"
            >
            <FaGithub size={16} /> View GitHub
            </a>
          </div>
        </motion.div>

        {/* Right: pure type/shape panel — no photography anywhere */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="relative"
        >
          <div className="relative bg-ink text-void border-4 border-edge shadow-brutal p-7 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-acid mb-6">
              <Code2 size={13} /> status.log
            </div>

            <StatRow value="04" label="Projects shipped" />
            <StatRow value="06" label="Technologies used" />
            <StatRow value="01" label="B.Tech CSE, in progress" last />

            <div className="mt-6 pt-5 border-t-3 border-void/30 font-mono text-[11px] text-void/70 leading-relaxed">
              <span className="text-acid">$</span> status --check
              <br />
              <span className="text-violet-soft">&gt;</span> available_for_opportunities: true
            </div>
          </div>

          <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-edge bg-coral -z-10" />
        </motion.div>
      </div>

      {/* marquee ticker strip — classic brutalist device */}
      <div className="relative border-t-4 border-edge bg-ink text-void py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee font-display uppercase text-sm tracking-[0.2em]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-3 mx-4">
              {item} <span className="text-acid">&#9670;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatRow({ value, label, last }) {
  return (
    <div
      className="flex items-baseline gap-4 py-3"
      style={{ borderBottom: last ? "none" : "1px solid rgba(239,237,228,0.25)" }}
    >
      <span className="font-display text-3xl text-acid">{value}</span>
      <span className="font-mono text-xs uppercase tracking-widest text-void/80">
        {label}
      </span>
    </div>
  );
}
