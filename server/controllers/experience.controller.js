import Experience from "../models/Experience.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// GET /api/experiences
export const getExperiences = asyncHandler(async (req, res) => {
  const experiences = await Experience.find({}).sort({ createdAt: -1 });
  res.status(200).json({ experiences });
});

// POST /api/experiences
export const createExperience = asyncHandler(async (req, res) => {
  const { company, role, duration, description } = req.body;

  const experience = await Experience.create({ company, role, duration, description });
  res.status(201).json({ experience });
});

// PUT /api/experiences/:id
export const updateExperience = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { company, role, duration, description } = req.body;

  const experience = await Experience.findByIdAndUpdate(
    id,
    { company, role, duration, description },
    { new: true, runValidators: true }
  );

  if (!experience) {
    return res.status(404).json({ message: "Experience not found" });
  }

  res.status(200).json({ experience });
});

// DELETE /api/experiences/:id
export const deleteExperience = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const experience = await Experience.findByIdAndDelete(id);

  if (!experience) {
    return res.status(404).json({ message: "Experience not found" });
  }

  res.status(200).json({ message: "Experience deleted" });
});

