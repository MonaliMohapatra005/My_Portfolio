import mongoose from "mongoose";

const EducationSchema = new mongoose.Schema(
  {
    college: { type: String, required: true, trim: true },
    degree: { type: String, default: "", trim: true },
    branch: { type: String, default: "", trim: true },
    cgpa: { type: String, default: "", trim: true },

    startYear: { type: Number, required: true },
    endYear: { type: Number, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Education", EducationSchema);

