import React, { useMemo, useState } from "react";
import api from "../services/api";
import "../styles/contact.css";

function validate({ name, email, subject, message }) {
  const errors = {};

  if (!name.trim()) errors.name = "Name is required.";
  if (!email.trim()) errors.email = "Email is required.";
  else {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk) errors.email = "Enter a valid email.";
  }
  if (!subject.trim()) errors.subject = "Subject is required.";
  if (!message.trim()) errors.message = "Message is required.";

  return errors;
}

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const isValid = useMemo(() => Object.keys(errors).length === 0, [errors]);

  async function onSubmit(e) {
    e.preventDefault();
    setSuccess(false);

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    try {
      setSubmitting(true);
      await api.post("/contact", form);
      setSuccess(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    } catch (err) {
      setErrors({ message: "Failed to send. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  function onChange(key) {
    return (e) => {
      const value = e.target.value;
      setForm((f) => ({ ...f, [key]: value }));

      // live clear field error
      setErrors((prev) => {
        if (!prev[key]) return prev;
        return { ...prev, [key]: undefined };
      });
    };
  }

  return (
    <section className="contact" id="contact" aria-label="Contact section">
      <div className="sectionHeader">
        <h2>Contact</h2>
        <p>Send me a message and I’ll get back to you.</p>
      </div>

      <div className="contactCard">
        {success && <div className="success">Message sent successfully ✅</div>}

        <form className="contactForm" onSubmit={onSubmit} noValidate>
          <div className="fieldGrid">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={onChange("name")}
                placeholder="Your name"
              />
              {errors.name && <div className="error">{errors.name}</div>}
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={onChange("email")}
                placeholder="you@example.com"
              />
              {errors.email && <div className="error">{errors.email}</div>}
            </div>

            <div className="field" style={{ gridColumn: "1 / -1" }}>
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                value={form.subject}
                onChange={onChange("subject")}
                placeholder="What’s this about?"
              />
              {errors.subject && <div className="error">{errors.subject}</div>}
            </div>

            <div className="field" style={{ gridColumn: "1 / -1" }}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                value={form.message}
                onChange={onChange("message")}
                placeholder="Write your message..."
                rows={6}
              />
              {errors.message && <div className="error">{errors.message}</div>}
            </div>
          </div>

          <div className="formActions">
            <button className="btn btnPrimary" type="submit" disabled={submitting || !isValid}>
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

