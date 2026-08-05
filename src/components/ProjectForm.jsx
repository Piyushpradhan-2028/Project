import { useEffect, useState } from "react";
import { X, Save, Plus, Trash2 } from "lucide-react";

const EMPTY = {
  title: "",
  tagline: "",
  description: "",
  problem: "",
  solution: "",
  category: "Web",
  status: "In Progress",
  featured: false,
  image: "",
  githubUrl: "",
  liveUrl: "",
  technologies: [],
  features: [],
};

const CATEGORY_OPTIONS = ["AI", "Web", "IoT", "ML", "Mobile", "Other"];
const STATUS_OPTIONS = ["Completed", "In Progress", "Planned"];

export default function ProjectForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [techInput, setTechInput] = useState("");
  const [featureInput, setFeatureInput] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(initial ? { ...EMPTY, ...initial } : EMPTY);
    setErrors({});
  }, [initial]);

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const addTech = () => {
    const value = techInput.trim();
    if (value && !form.technologies.includes(value)) {
      update("technologies", [...form.technologies, value]);
    }
    setTechInput("");
  };

  const addFeature = () => {
    const value = featureInput.trim();
    if (value) update("features", [...form.features, value]);
    setFeatureInput("");
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Project title is required.";
    if (!form.description.trim()) errs.description = "A description helps visitors understand the project.";
    if (form.githubUrl && !/^https?:\/\//.test(form.githubUrl)) {
      errs.githubUrl = "GitHub link should start with http:// or https://";
    }
    if (form.liveUrl && !/^https?:\/\//.test(form.liveUrl)) {
      errs.liveUrl = "Live demo link should start with http:// or https://";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Project title" error={errors.title} required>
          <input
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="AI Interview Coach"
            className="input"
          />
        </Field>
        <Field label="Tagline">
          <input
            value={form.tagline}
            onChange={(e) => update("tagline", e.target.value)}
            placeholder="One line hook shown on the card"
            className="input"
          />
        </Field>
      </div>

      <Field label="Description" error={errors.description} required>
        <textarea
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          rows={3}
          placeholder="What does this project do?"
          className="input resize-y"
        />
      </Field>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Problem statement">
          <textarea
            value={form.problem}
            onChange={(e) => update("problem", e.target.value)}
            rows={3}
            placeholder="What problem were you solving?"
            className="input resize-y"
          />
        </Field>
        <Field label="Solution">
          <textarea
            value={form.solution}
            onChange={(e) => update("solution", e.target.value)}
            rows={3}
            placeholder="How did you solve it?"
            className="input resize-y"
          />
        </Field>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Field label="Category">
          <select
            value={form.category}
            onChange={(e) => update("category", e.target.value)}
            className="input"
          >
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Status">
          <select
            value={form.status}
            onChange={(e) => update("status", e.target.value)}
            className="input"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Featured">
          <label className="flex items-center gap-2 h-[46px] px-4 border border-edge bg-void cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => update("featured", e.target.checked)}
              className="accent-cyan w-4 h-4"
            />
            <span className="text-sm text-ink-dim">Show in Featured section</span>
          </label>
        </Field>
      </div>

      <Field label="Image URL">
        <input
          value={form.image}
          onChange={(e) => update("image", e.target.value)}
          placeholder="https://... screenshot or cover image"
          className="input"
        />
      </Field>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="GitHub repository" error={errors.githubUrl}>
          <input
            value={form.githubUrl}
            onChange={(e) => update("githubUrl", e.target.value)}
            placeholder="https://github.com/you/project"
            className="input"
          />
        </Field>
        <Field label="Live demo URL" error={errors.liveUrl}>
          <input
            value={form.liveUrl}
            onChange={(e) => update("liveUrl", e.target.value)}
            placeholder="https://your-project.vercel.app"
            className="input"
          />
        </Field>
      </div>

      <Field label="Technologies used">
        <div className="flex gap-2">
          <input
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTech())}
            placeholder="React.js — press Enter to add"
            className="input"
          />
          <button type="button" onClick={addTech} className="btn-icon">
            <Plus size={16} />
          </button>
        </div>
        {form.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {form.technologies.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 border border-edge text-ink-dim"
              >
                {t}
                <button
                  type="button"
                  onClick={() => update("technologies", form.technologies.filter((x) => x !== t))}
                  className="text-ink-faint hover:text-coral"
                  aria-label={`Remove ${t}`}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        )}
      </Field>

      <Field label="Key features">
        <div className="flex gap-2">
          <input
            value={featureInput}
            onChange={(e) => setFeatureInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
            placeholder="Real-time speech-to-text — press Enter to add"
            className="input"
          />
          <button type="button" onClick={addFeature} className="btn-icon">
            <Plus size={16} />
          </button>
        </div>
        {form.features.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {form.features.map((f, i) => (
              <li
                key={`${f}-${i}`}
                className="flex items-center justify-between gap-2 text-sm text-ink-dim border border-edge px-3 py-1.5"
              >
                {f}
                <button
                  type="button"
                  onClick={() => update("features", form.features.filter((_, idx) => idx !== i))}
                  className="text-ink-faint hover:text-coral shrink-0"
                  aria-label="Remove feature"
                >
                  <Trash2 size={13} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Field>

      <div className="flex items-center justify-end gap-3 pt-2 border-t border-edge">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 text-xs font-display uppercase tracking-wider border border-edge text-ink-dim hover:text-ink transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-display uppercase tracking-wider bg-cyan text-void hover:brightness-110 shadow-glow transition-all"
        >
          <Save size={14} /> Save Project
        </button>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: #0A0D18;
          border: 1px solid #232B47;
          padding: 0.65rem 1rem;
          color: #EDEFF7;
          font-size: 0.875rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .input:focus { border-color: rgba(79,216,234,0.6); }
        .input::placeholder { color: #6A7094; }
        .btn-icon {
          display: flex; align-items: center; justify-content: center;
          width: 46px; border: 1px solid #232B47; color: #4FD8EA;
          background: rgba(79,216,234,0.08); transition: background 0.2s;
        }
        .btn-icon:hover { background: rgba(79,216,234,0.18); }
      `}</style>
    </form>
  );
}

function Field({ label, error, required, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-display uppercase tracking-wider text-ink-faint mb-1.5">
        {label} {required && <span className="text-coral">*</span>}
      </span>
      {children}
      {error && <span className="block text-[11px] text-coral mt-1 font-mono">{error}</span>}
    </label>
  );
}
