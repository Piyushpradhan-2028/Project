import { getItem, setItem } from "./storage";
import sampleProjects from "../data/sampleProjects";

const PROJECTS_KEY = "projects";

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function ensureSeeded() {
  const existing = await getItem(PROJECTS_KEY);
  if (existing === null) {
    await setItem(PROJECTS_KEY, sampleProjects);
    return sampleProjects;
  }
  return existing;
}

export async function getAllProjects() {
  const projects = await ensureSeeded();
  return [...projects].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function getProjectById(id) {
  const projects = await getAllProjects();
  return projects.find((p) => p.id === id) || null;
}

export async function createProject(data) {
  const projects = await getAllProjects();

  let id = slugify(data.title || "project");
  let suffix = 1;
  const existingIds = new Set(projects.map((p) => p.id));
  while (existingIds.has(id)) {
    suffix += 1;
    id = `${slugify(data.title || "project")}-${suffix}`;
  }

  const maxOrder = projects.reduce((m, p) => Math.max(m, p.order ?? 0), 0);

  const newProject = {
    id,
    order: maxOrder + 1,
    featured: false,
    status: "In Progress",
    category: "Other",
    technologies: [],
    features: [],
    image: "",
    githubUrl: "",
    liveUrl: "",
    tagline: "",
    problem: "",
    solution: "",
    description: "",
    ...data,
  };

  const updated = [...projects, newProject];
  await setItem(PROJECTS_KEY, updated);
  return newProject;
}

export async function updateProject(id, data) {
  const projects = await getAllProjects();
  const updated = projects.map((p) => (p.id === id ? { ...p, ...data, id } : p));
  await setItem(PROJECTS_KEY, updated);
  return updated.find((p) => p.id === id);
}

export async function deleteProject(id) {
  const projects = await getAllProjects();
  const updated = projects.filter((p) => p.id !== id);
  await setItem(PROJECTS_KEY, updated);
  return true;
}

export async function reorderProjects(orderedIds) {
  const projects = await getAllProjects();
  const updated = projects.map((p) => {
    const idx = orderedIds.indexOf(p.id);
    return idx === -1 ? p : { ...p, order: idx + 1 };
  });
  await setItem(PROJECTS_KEY, updated);
  return updated;
}

export async function getCategories(projects) {
  const list = projects || (await getAllProjects());
  return Array.from(new Set(list.map((p) => p.category).filter(Boolean)));
}

export async function getTechnologies(projects) {
  const list = projects || (await getAllProjects());
  const all = list.flatMap((p) => p.technologies || []);
  return Array.from(new Set(all));
}
