import ContactMessage from "../models/ContactMessage.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// POST /api/contact
export const createContactMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;

  const contactMessage = await ContactMessage.create({
    name,
    email,
    subject,
    message
  });

  res.status(201).json({ message: "Message received", contactMessage });
});

// GET /api/contact (optional admin endpoint)
export const getContactMessages = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.find({}).sort({ createdAt: -1 });
  res.status(200).json({ messages });
});

