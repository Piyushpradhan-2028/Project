import { Search, X } from "lucide-react";

export default function SearchFilterBar({
  search,
  onSearchChange,
  categories,
  activeCategory,
  onCategoryChange,
  technologies,
  activeTech,
  onTechChange,
  statuses,
  activeStatus,
  onStatusChange,
  onClear,
}) {
  const hasActiveFilters =
    search || activeCategory !== "All" || activeTech !== "All" || activeStatus !== "All";

  return (
    <div className="mb-10">
      <div className="relative max-w-xl mx-auto">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search projects by name..."
          className="w-full bg-panel border border-edge focus:border-cyan/60 outline-none pl-11 pr-4 py-3 text-ink placeholder:text-ink-faint font-body text-sm transition-colors"
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 items-center">
        <FilterRow
          label="Category"
          options={["All", ...categories]}
          active={activeCategory}
          onChange={onCategoryChange}
        />
        <FilterRow
          label="Technology"
          options={["All", ...technologies]}
          active={activeTech}
          onChange={onTechChange}
        />
        <FilterRow
          label="Status"
          options={["All", ...statuses]}
          active={activeStatus}
          onChange={onStatusChange}
        />

        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-faint hover:text-coral transition-colors mt-1"
          >
            <X size={12} /> Clear filters
          </button>
        )}
      </div>
    </div>
  );
}

function FilterRow({ label, options, active, onChange }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <span className="text-[10px] font-mono uppercase tracking-widest text-ink-faint mr-1">
        {label}:
      </span>
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-3 py-1.5 text-xs font-display uppercase tracking-wider border transition-colors ${
            active === opt
              ? "border-cyan text-cyan bg-cyan/10"
              : "border-edge text-ink-faint hover:border-cyan/40 hover:text-ink-dim"
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
