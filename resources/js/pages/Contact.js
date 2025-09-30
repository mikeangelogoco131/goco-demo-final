import React, { useState } from "react";
import "../../sass/pages/Contact.scss";

export default function Contact() {
  // Form state
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    setSuccessMsg("");

    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.status === 201) {
        setSuccessMsg("✅ Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else if (res.status === 422) {
        setErrors(data.errors || {});
      } else {
        setErrors({ general: data.message || "Something went wrong." });
      }
    } catch (err) {
      setErrors({ general: "Network error — could not connect to server." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>

      {/* Success Message */}
      {successMsg && <div className="success-message">{successMsg}</div>}

      {/* General Error */}
      {errors.general && <div className="error-message">{errors.general}</div>}

      <form onSubmit={handleSubmit} className="contact-form" noValidate>
        {/* Name */}
        <div className="form-group">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            disabled={submitting}
            className={errors.name ? "input-error" : ""}
          />
          {errors.name && <small className="field-error">{errors.name[0]}</small>}
        </div>

        {/* Email */}
        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            disabled={submitting}
            className={errors.email ? "input-error" : ""}
          />
          {errors.email && <small className="field-error">{errors.email[0]}</small>}
        </div>

        {/* Message */}
        <div className="form-group">
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            disabled={submitting}
            className={errors.message ? "input-error" : ""}
          ></textarea>
          {errors.message && <small className="field-error">{errors.message[0]}</small>}
        </div>

        {/* Submit Button */}
        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}
