"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function PostOpportunity() {
  const [form, setForm] = useState({
    title: "", company: "", location: "", type: "Internship",
    tag: "", deadline: "", logo: "💼", apply_link: "", description: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setSuccess(true);
        setForm({
          title: "", company: "", location: "", type: "Internship",
          tag: "", deadline: "", logo: "💼", apply_link: "", description: ""
        });
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    background: "#1a1a1a",
    border: "1px solid #2a2a2a",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "15px",
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    color: "#aaa",
    fontSize: "13px",
    fontWeight: "600",
    marginBottom: "8px",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  };

  return (
    <main>
      <Navbar />
      <section style={{ background: "#0d0d0d", minHeight: "100vh", padding: "60px 40px" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>

          {/* Header */}
          <div style={{ marginBottom: "40px" }}>
            <h1 style={{ fontSize: "32px", fontWeight: "800", color: "#fff" }}>
              Post an <span style={{ color: "#DC143C" }}>Opportunity</span>
            </h1>
            <p style={{ color: "#666", marginTop: "8px" }}>
              Fill in the details below to post a new listing for students
            </p>
          </div>

          {/* Success Message */}
          {success && (
            <div style={{
              background: "rgba(74,255,128,0.1)",
              border: "1px solid rgba(74,255,128,0.3)",
              borderRadius: "8px",
              padding: "16px 20px",
              color: "#4aff80",
              marginBottom: "24px",
              fontSize: "15px"
            }}>
              ✅ Opportunity posted successfully! Students can now see it on the homepage.
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

            {/* Title */}
            <div>
              <label style={labelStyle}>Job Title *</label>
              <input name="title" value={form.title} onChange={handleChange}
                placeholder="e.g. Frontend Developer Intern"
                required style={inputStyle} />
            </div>

            {/* Company */}
            <div>
              <label style={labelStyle}>Company / Organizer *</label>
              <input name="company" value={form.company} onChange={handleChange}
                placeholder="e.g. Google"
                required style={inputStyle} />
            </div>

            {/* Type */}
            <div>
              <label style={labelStyle}>Opportunity Type *</label>
              <select name="type" value={form.type} onChange={handleChange}
                required style={inputStyle}>
                <option value="Internship">Internship</option>
                <option value="Job">Job</option>
                <option value="Hackathon">Hackathon</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <label style={labelStyle}>Location *</label>
              <input name="location" value={form.location} onChange={handleChange}
                placeholder="e.g. Remote / Bangalore / Online"
                required style={inputStyle} />
            </div>

            {/* Tags */}
            <div>
              <label style={labelStyle}>Skills / Tags *</label>
              <input name="tag" value={form.tag} onChange={handleChange}
                placeholder="e.g. React, Node.js, Python"
                required style={inputStyle} />
            </div>

            {/* Deadline */}
            <div>
              <label style={labelStyle}>Application Deadline *</label>
              <input name="deadline" type="date" value={form.deadline}
                onChange={handleChange} required style={inputStyle} />
            </div>

            {/* Logo Emoji */}
            <div>
              <label style={labelStyle}>Logo Emoji</label>
              <input name="logo" value={form.logo} onChange={handleChange}
                placeholder="e.g. 💼 or 🚀"
                style={inputStyle} />
              <p style={{ color: "#555", fontSize: "12px", marginTop: "6px" }}>
                Pick any emoji to represent the company
              </p>
            </div>

            {/* Apply Link */}
            <div>
              <label style={labelStyle}>Application Link</label>
              <input name="apply_link" value={form.apply_link} onChange={handleChange}
                placeholder="https://careers.company.com/apply"
                style={inputStyle} />
            </div>

            {/* Description */}
            <div>
              <label style={labelStyle}>Description</label>
              <textarea name="description" value={form.description}
                onChange={handleChange}
                placeholder="Describe the role, requirements, benefits..."
                rows={5}
                style={{ ...inputStyle, resize: "vertical", lineHeight: "1.6" }} />
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading} style={{
              background: loading ? "#555" : "#DC143C",
              color: "#fff",
              border: "none",
              padding: "16px",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer",
              letterSpacing: "0.5px"
            }}>
              {loading ? "Posting..." : "🚀 Post Opportunity"}
            </button>

          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}