import { SearchX } from "lucide-react";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects, onViewDetails, loading }) {
  if (loading) {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-[380px] bg-panel border border-edge animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="hud-frame flex flex-col items-center text-center py-20 border border-edge bg-panel/50">
        <SearchX size={32} className="text-ink-faint mb-4" />
        <p className="font-display text-lg text-ink-dim">No projects match those filters</p>
        <p className="text-sm text-ink-faint mt-1">
          Try a different search term or clear the active filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, i) => (
        <ProjectCard
          key={project.id}
          project={project}
          onViewDetails={onViewDetails}
          index={i}
        />
      ))}
    </div>
  );
}
