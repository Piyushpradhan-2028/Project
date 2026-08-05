import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, LogOut, ArrowLeft, Star, ExternalLink, LayoutGrid, Search } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  getAllProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../services/projectService";
import { isAuthenticated, logout } from "../services/authService";
import ProjectForm from "../components/ProjectForm";
import ConfirmDialog from "../components/ConfirmDialog";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    isAuthenticated().then((ok) => {
      if (!ok) {
        navigate("/admin");
      } else {
        setChecking(false);
        refresh();
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  const refresh = async () => {
    setLoading(true);
    const data = await getAllProjects();
    setProjects(data);
    setLoading(false);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  const handleLogout = async () => {
    await logout();
    navigate("/admin");
  };

  const openCreate = () => {
    setEditingProject(null);
    setFormOpen(true);
  };

  const openEdit = (project) => {
    setEditingProject(project);
    setFormOpen(true);
  };

  const handleSubmit = async (data) => {
    if (editingProject) {
      await updateProject(editingProject.id, data);
      showToast("Project updated.");
    } else {
      await createProject(data);
      showToast("Project added.");
    }
    setFormOpen(false);
    setEditingProject(null);
    refresh();
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteProject(deleteTarget.id);
    showToast("Project deleted.");
    setDeleteTarget(null);
    refresh();
  };

  const filtered = useMemo(
    () => projects.filter((p) => p.title.toLowerCase().includes(search.toLowerCase())),
    [projects, search]
  );

  const stats = useMemo(
    () => ({
      total: projects.length,
      featured: projects.filter((p) => p.featured).length,
      completed: projects.filter((p) => p.status === "Completed").length,
    }),
    [projects]
  );

  if (checking) return null;

  return (
    <div className="min-h-screen bg-void bg-grid-fade">
      <header className="border-b-4 border-edge bg-panel sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="text-ink-faint hover:text-cyan transition-colors"
              aria-label="Back to portfolio"
            >
              <ArrowLeft size={18} />
            </button>
            <h1 className="font-display uppercase tracking-widest text-sm text-ink flex items-center gap-2">
              <LayoutGrid size={16} className="text-cyan" /> Owner Dashboard
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 text-xs font-display uppercase tracking-wider text-ink-faint hover:text-coral transition-colors"
          >
            <LogOut size={14} /> Log out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          <StatCard label="Total Projects" value={stats.total} accent="cyan" />
          <StatCard label="Featured" value={stats.featured} accent="coral" />
          <StatCard label="Completed" value={stats.completed} accent="violet" />
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your projects..."
              className="w-full bg-panel border border-edge focus:border-cyan/60 outline-none pl-9 pr-3 py-2.5 text-sm text-ink placeholder:text-ink-faint transition-colors"
            />
          </div>
          <button
            onClick={openCreate}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-cyan text-void font-display font-600 uppercase tracking-wider text-sm shadow-glow hover:brightness-110 transition-all"
          >
            <Plus size={16} /> Add New Project
          </button>
        </div>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-20 bg-panel border border-edge animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="hud-frame border border-edge bg-panel/50 py-16 text-center">
            <p className="text-ink-dim font-display">
              {projects.length === 0
                ? "No projects yet — add your first one."
                : "No projects match that search."}
            </p>
          </div>
        ) : (
          <div className="border border-edge divide-y divide-edge bg-panel/40">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 hover:bg-panel/70 transition-colors"
              >
                <div className="w-full sm:w-20 h-20 shrink-0 bg-panel2 overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  ) : null}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display font-600 text-ink">{project.title}</h3>
                    {project.featured && (
                      <Star size={13} className="text-coral" fill="currentColor" />
                    )}
                    <span className="text-[10px] font-mono uppercase tracking-widest px-1.5 py-0.5 border border-edge text-ink-faint">
                      {project.category}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest px-1.5 py-0.5 border border-cyan/30 text-cyan">
                      {project.status}
                    </span>
                  </div>
                  <p className="text-sm text-ink-faint truncate mt-1 max-w-lg">
                    {project.tagline || project.description}
                  </p>
                  <div className="flex items-center gap-3 mt-1.5 text-[11px] text-ink-faint">
                    {project.githubUrl && (
                      <span className="inline-flex items-center gap-1">
                        <FaGithub size={11} /> linked
                      </span>
                    )}
                    {project.liveUrl && (
                      <span className="inline-flex items-center gap-1">
                        <ExternalLink size={11} /> live
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => openEdit(project)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-display uppercase tracking-wider border border-edge text-ink-dim hover:border-cyan/50 hover:text-cyan transition-colors"
                  >
                    <Pencil size={13} /> Edit
                  </button>
                  <button
                    onClick={() => setDeleteTarget(project)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-display uppercase tracking-wider border border-edge text-ink-dim hover:border-coral/50 hover:text-coral transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center bg-void/85 backdrop-blur-sm overflow-y-auto p-0 sm:p-6"
            onClick={() => setFormOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-2xl bg-panel border border-edge sm:my-8 min-h-screen sm:min-h-0 p-6 sm:p-8"
            >
              <h2 className="font-display font-700 text-2xl text-ink mb-6">
                {editingProject ? "Edit Project" : "Add New Project"}
              </h2>
              <ProjectForm
                initial={editingProject}
                onSubmit={handleSubmit}
                onCancel={() => setFormOpen(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this project?"
        message={`"${deleteTarget?.title}" will be permanently removed from your portfolio. This can't be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] px-5 py-3 bg-panel border border-cyan/40 text-cyan text-sm font-display shadow-glow"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatCard({ label, value, accent }) {
  const colors = {
    cyan: "text-cyan border-cyan/30",
    coral: "text-coral border-coral/30",
    violet: "text-violet-soft border-violet/30",
  };
  return (
    <div className={`hud-frame border bg-panel/50 p-5 ${colors[accent]}`}>
      <span className="block text-3xl font-display font-700">{value}</span>
      <span className="text-xs font-mono uppercase tracking-widest text-ink-faint">{label}</span>
    </div>
  );
}
