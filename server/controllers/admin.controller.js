import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// POST /api/auth/seed-admin
// Creates a single admin user if it doesn't exist.
// Body or env:
//   email, password, role
export const seedAdmin = asyncHandler(async (req, res) => {
  const email = req.body?.email || process.env.ADMIN_EMAIL;
  const password = req.body?.password || process.env.ADMIN_PASSWORD;
  const role = req.body?.role || "admin";

  if (!email || !password) {
    return res.status(400).json({
      message: "ADMIN_EMAIL and ADMIN_PASSWORD must be set (or send email/password in request body)"
    });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(200).json({
      message: "Admin already exists",
      admin: { email: existing.email, role: existing.role }
    });
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await User.create({
    email,
    passwordHash,
    role
  });

  const token = jwt.sign(
    { userId: user._id.toString(), email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.status(201).json({
    message: "Admin seeded successfully",
    admin: { email: user.email, role: user.role },
    token
  });
});


