import Education from "../models/Education.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// GET /api/education
export const getEducation = asyncHandler(async (req, res) => {
  const education = await Education.find({}).sort({ startYear: -1, createdAt: -1 });
  res.status(200).json({ education });
});

// POST /api/education
export const createEducation = asyncHandler(async (req, res) => {
  const { college, degree, branch, cgpa, startYear, endYear } = req.body;

  const edu = await Education.create({
    college,
    degree,
    branch,
    cgpa,
    startYear,
    endYear
  });

  res.status(201).json({ education: edu });
});

// PUT /api/education/:id
export const updateEducation = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { college, degree, branch, cgpa, startYear, endYear } = req.body;

  const edu = await Education.findByIdAndUpdate(
    id,
    { college, degree, branch, cgpa, startYear, endYear },
    { new: true, runValidators: true }
  );

  if (!edu) {
    return res.status(404).json({ message: "Education entry not found" });
  }

  res.status(200).json({ education: edu });
});

// DELETE /api/education/:id
export const deleteEducation = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const edu = await Education.findByIdAndDelete(id);

  if (!edu) {
    return res.status(404).json({ message: "Education entry not found" });
  }

  res.status(200).json({ message: "Education deleted" });
});

