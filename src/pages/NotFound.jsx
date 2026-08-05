import { Link } from "react-router-dom";
import { Home, Zap } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-void bg-grid-fade flex items-center justify-center px-5 text-center">
      <div>
        <div className="relative inline-flex items-center justify-center mb-6">
          <div className="absolute inset-0 -m-8 rounded-full border border-dashed border-cyan/25 animate-spin-slow" />
          <span className="font-display font-700 text-8xl text-transparent bg-clip-text bg-gradient-to-r from-cyan to-violet-soft text-glow">
            404
          </span>
        </div>
        <h1 className="font-display text-2xl text-ink mb-2">This page went off-screen.</h1>
        <p className="text-ink-dim max-w-sm mx-auto mb-8">
          The page you're looking for doesn't exist, or the link is out of date.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-cyan text-void font-display font-600 uppercase tracking-wider text-sm shadow-glow hover:brightness-110 transition-all"
        >
          <Home size={16} /> Back to Home
        </Link>
        <div className="mt-10 flex items-center justify-center gap-2 text-ink-faint text-xs font-mono">
          <Zap size={12} /> PIYUSH.dev
        </div>
      </div>
    </div>
  );
}
