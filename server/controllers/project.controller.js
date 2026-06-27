import Project from "../models/Project.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// GET /api/projects
export const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({}).sort({ order: 1, createdAt: -1 });
  res.status(200).json({ projects });
});

// POST /api/projects
export const createProject = asyncHandler(async (req, res) => {
  const { title, description, technologies, githubLink, liveLink, image, order } = req.body;

  const project = await Project.create({
    title,
    description,
    technologies,
    githubLink,
    liveLink,
    image,
    order
  });

  res.status(201).json({ project });
});

// PUT /api/projects/:id
export const updateProject = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, description, technologies, githubLink, liveLink, image, order } = req.body;

  const project = await Project.findByIdAndUpdate(
    id,
    { title, description, technologies, githubLink, liveLink, image, order },
    { new: true, runValidators: true }
  );

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  res.status(200).json({ project });
});

// DELETE /api/projects/:id
export const deleteProject = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const project = await Project.findByIdAndDelete(id);

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  res.status(200).json({ message: "Project deleted" });
});

