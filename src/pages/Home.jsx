import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import About from "../components/About";
import SearchFilterBar from "../components/SearchFilterBar";
import ProjectGrid from "../components/ProjectGrid";
import ProjectDetailsModal from "../components/ProjectDetailsModal";
import TechStats from "../components/TechStats";
import BackToTop from "../components/BackToTop";
import { getAllProjects } from "../services/projectService";
import { Star } from "lucide-react";

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [tech, setTech] = useState("All");
  const [status, setStatus] = useState("All");

  useEffect(() => {
    let mounted = true;
    getAllProjects().then((data) => {
      if (!mounted) return;
      setProjects(data);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Open a project directly if the URL contains a #project-<id> hash
  useEffect(() => {
    if (loading || projects.length === 0) return;
    const hash = window.location.hash;
    if (hash.startsWith("#project-")) {
      const id = hash.replace("#project-", "");
      const found = projects.find((p) => p.id === id);
      if (found) setSelected(found);
    }
  }, [loading, projects]);

  const categories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category).filter(Boolean))),
    [projects]
  );
  const technologies = useMemo(
    () => Array.from(new Set(projects.flatMap((p) => p.technologies || []))),
    [projects]
  );
  const statuses = useMemo(
    () => Array.from(new Set(projects.map((p) => p.status).filter(Boolean))),
    [projects]
  );

  const featured = useMemo(() => projects.filter((p) => p.featured), [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || p.category === category;
      const matchesTech = tech === "All" || (p.technologies || []).includes(tech);
      const matchesStatus = status === "All" || p.status === status;
      return matchesSearch && matchesCategory && matchesTech && matchesStatus;
    });
  }, [projects, search, category, tech, status]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setTech("All");
    setStatus("All");
  };

  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <Hero />

      {featured.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
          <div className="flex items-center gap-2 mb-8">
            <Star size={16} className="text-coral" fill="currentColor" />
            <h2 className="font-display uppercase tracking-widest text-sm text-coral">
              Featured Projects
            </h2>
          </div>
          <ProjectGrid projects={featured} onViewDetails={setSelected} loading={loading} />
        </section>
      )}

      <section id="projects" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 scroll-mt-20">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-cyan">
            // all projects
          </span>
          <h2 className="mt-3 font-display font-700 text-3xl sm:text-4xl text-ink">
            Everything I've Built
          </h2>
          <p className="mt-2 text-ink-dim">
            {projects.length} project{projects.length !== 1 ? "s" : ""} and counting.
          </p>
        </div>

        <SearchFilterBar
          search={search}
          onSearchChange={setSearch}
          categories={categories}
          activeCategory={category}
          onCategoryChange={setCategory}
          technologies={technologies}
          activeTech={tech}
          onTechChange={setTech}
          statuses={statuses}
          activeStatus={status}
          onStatusChange={setStatus}
          onClear={clearFilters}
        />

        <ProjectGrid projects={filtered} onViewDetails={setSelected} loading={loading} />

        {!loading && projects.length > 0 && <TechStats projects={projects} />}
      </section>

      <About />
      <Footer />
      <BackToTop />

      <ProjectDetailsModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
