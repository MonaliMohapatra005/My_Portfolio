import Skill from "../models/Skill.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// GET /api/skills
export const getSkills = asyncHandler(async (req, res) => {
  const skills = await Skill.find({}).sort({ order: 1, createdAt: -1 });
  res.status(200).json({ skills });
});

// POST /api/skills
export const createSkill = asyncHandler(async (req, res) => {
  const { name, category, icon, order } = req.body;

  const skill = await Skill.create({ name, category, icon, order });
  res.status(201).json({ skill });
});

// PUT /api/skills/:id
export const updateSkill = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, category, icon, order } = req.body;

  const skill = await Skill.findByIdAndUpdate(
    id,
    { name, category, icon, order },
    { new: true, runValidators: true }
  );

  if (!skill) {
    return res.status(404).json({ message: "Skill not found" });
  }

  res.status(200).json({ skill });
});

// DELETE /api/skills/:id
export const deleteSkill = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const skill = await Skill.findByIdAndDelete(id);

  if (!skill) {
    return res.status(404).json({ message: "Skill not found" });
  }

  res.status(200).json({ message: "Skill deleted" });
});

