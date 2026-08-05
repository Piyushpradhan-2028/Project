import { GraduationCap, Code2, Rocket } from "lucide-react";

const POINTS = [
  {
    icon: GraduationCap,
    title: "Currently",
    body: "B.Tech in Computer Science Engineering, building projects alongside coursework.",
  },
  {
    icon: Code2,
    title: "Focus",
    body: "Full-stack web development, applied AI, and the occasional IoT experiment.",
  },
  {
    icon: Rocket,
    title: "Approach",
    body: "Ship real, working things — every project here is live or has working source code.",
  },
];

export default function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
      <div className="max-w-2xl">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-cyan">// about</span>
        <h2 className="mt-3 font-display font-700 text-3xl sm:text-4xl text-ink">
          Student. Builder. Shipping in public.
        </h2>
        <p className="mt-4 text-ink-dim leading-relaxed">
          I'm Piyush — a Computer Science Engineering student who learns best by
          building. Every project on this page started as a problem I actually
          wanted solved, not a tutorial I followed line by line.
        </p>
      </div>

      <div className="mt-12 grid sm:grid-cols-3 gap-6">
        {POINTS.map(({ icon: Icon, title, body }) => (
          <div key={title} className="hud-frame border border-edge bg-panel/50 p-6">
            <Icon size={20} className="text-cyan mb-4" />
            <h3 className="font-display uppercase tracking-widest text-sm text-ink mb-2">
              {title}
            </h3>
            <p className="text-sm text-ink-dim leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
