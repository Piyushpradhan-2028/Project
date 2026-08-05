import { Boxes } from "lucide-react";

export default function TechStats({ projects }) {
  const counts = {};
  projects.forEach((p) => {
    (p.technologies || []).forEach((t) => {
      counts[t] = (counts[t] || 0) + 1;
    });
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8);

  if (sorted.length === 0) return null;

  const max = sorted[0][1];

  return (
    <div className="mt-16 border border-edge bg-panel/50 p-6 sm:p-8">
      <h3 className="font-display uppercase tracking-widest text-xs text-ink-faint mb-6 flex items-center gap-2">
        <Boxes size={13} /> Technology Footprint
      </h3>
      <div className="space-y-3">
        {sorted.map(([tech, count]) => (
          <div key={tech} className="flex items-center gap-4">
            <span className="w-28 shrink-0 text-xs font-mono text-ink-dim truncate">{tech}</span>
            <div className="flex-1 h-2 bg-void/60 border border-edge overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan to-violet"
                style={{ width: `${(count / max) * 100}%` }}
              />
            </div>
            <span className="w-6 text-right text-xs font-mono text-ink-faint">{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
