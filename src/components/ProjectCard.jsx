import { motion } from "framer-motion";
import { ExternalLink, Eye, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const STATUS_STYLES = {
  Completed: "text-cyan border-cyan/40 bg-cyan/10",
  "In Progress": "text-coral border-coral/40 bg-coral/10",
  Planned: "text-violet-soft border-violet/40 bg-violet/10",
};

export default function ProjectCard({ project, onViewDetails, index = 0 }) {
  const statusClass = STATUS_STYLES[project.status] || STATUS_STYLES.Planned;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.05 }}
      className="hud-frame group relative flex flex-col bg-panel border border-edge hover:border-cyan/40 transition-colors duration-300 overflow-hidden"
    >
      {project.featured && (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 px-2 py-1 bg-void/80 backdrop-blur border border-coral/40 text-coral text-[10px] font-mono uppercase tracking-widest">
          <Star size={10} fill="currentColor" /> Featured
        </div>
      )}

      <div className="relative h-48 overflow-hidden bg-panel2">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink-faint font-mono text-xs">
            No preview available
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent" />
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-violet-soft">
            {project.category}
          </span>
          <span
            className={`text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 border rounded-sm ${statusClass}`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="font-display font-600 text-xl text-ink group-hover:text-cyan transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-ink-dim leading-relaxed line-clamp-2">
          {project.tagline || project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {(project.technologies || []).slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono px-2 py-1 border border-edge text-ink-faint"
            >
              {tech}
            </span>
          ))}
          {project.technologies?.length > 4 && (
            <span className="text-[10px] font-mono px-2 py-1 text-ink-faint">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-edge/70 flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-display uppercase tracking-wider border border-edge text-ink-dim hover:border-cyan/50 hover:text-cyan transition-colors"
            >
              <FaGithub size={13} /> GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-display uppercase tracking-wider border border-edge text-ink-dim hover:border-coral/50 hover:text-coral transition-colors"
            >
              <ExternalLink size={13} /> Live Demo
            </a>
          )}
          <button
            onClick={() => onViewDetails(project)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-display uppercase tracking-wider bg-cyan/10 text-cyan border border-cyan/30 hover:bg-cyan/20 transition-colors"
            aria-label={`View details for ${project.title}`}
          >
            <Eye size={13} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
