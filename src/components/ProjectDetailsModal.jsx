import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ExternalLink, Link2, Check, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function ProjectDetailsModal({ project, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#project-${project.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard API unavailable — fail silently, link is still shareable via URL bar
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-0 sm:p-6 bg-void/85 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-3xl bg-panel border border-edge sm:my-8 min-h-screen sm:min-h-0"
          >
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center bg-void/70 border border-edge text-ink-dim hover:text-cyan hover:border-cyan/50 transition-colors"
            >
              <X size={18} />
            </button>

            {project.image && (
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} large preview`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/20 to-transparent" />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-1 border border-violet/40 text-violet-soft bg-violet/10">
                  {project.category}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-1 border border-cyan/40 text-cyan bg-cyan/10">
                  {project.status}
                </span>
                {project.featured && (
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-1 border border-coral/40 text-coral bg-coral/10">
                    Featured
                  </span>
                )}
              </div>

              <h2 className="font-display font-700 text-3xl sm:text-4xl text-ink">
                {project.title}
              </h2>
              <p className="mt-2 text-ink-dim leading-relaxed">{project.description}</p>

              {(project.problem || project.solution) && (
                <div className="mt-8 grid sm:grid-cols-2 gap-6">
                  {project.problem && (
                    <div className="hud-frame border border-edge p-4 bg-void/40">
                      <h3 className="font-display uppercase tracking-widest text-xs text-coral mb-2">
                        Problem
                      </h3>
                      <p className="text-sm text-ink-dim leading-relaxed">{project.problem}</p>
                    </div>
                  )}
                  {project.solution && (
                    <div className="hud-frame border border-edge p-4 bg-void/40">
                      <h3 className="font-display uppercase tracking-widest text-xs text-cyan mb-2">
                        Solution
                      </h3>
                      <p className="text-sm text-ink-dim leading-relaxed">{project.solution}</p>
                    </div>
                  )}
                </div>
              )}

              {project.features?.length > 0 && (
                <div className="mt-8">
                  <h3 className="font-display uppercase tracking-widest text-xs text-ink-faint mb-3 flex items-center gap-2">
                    <Layers size={13} /> Key Features
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {project.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-ink-dim before:content-['▸'] before:text-cyan before:mt-0.5"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologies?.length > 0 && (
                <div className="mt-8">
                  <h3 className="font-display uppercase tracking-widest text-xs text-ink-faint mb-3">
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-2.5 py-1 border border-edge text-ink-dim"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-9 flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-edge text-ink hover:border-cyan/50 hover:text-cyan font-display uppercase tracking-wider text-sm transition-colors"
                  >
                    <FaGithub size={15} /> GitHub Repo
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-cyan text-void hover:brightness-110 font-display uppercase tracking-wider text-sm shadow-glow transition-all"
                  >
                    <ExternalLink size={15} /> Live Demo
                  </a>
                )}
                <button
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-edge text-ink-dim hover:border-violet/50 hover:text-violet-soft font-display uppercase tracking-wider text-sm transition-colors"
                >
                  {copied ? <Check size={15} /> : <Link2 size={15} />}
                  {copied ? "Copied!" : "Copy Link"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
