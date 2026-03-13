export default function OpportunityCard({ title, company, location, type, tag, deadline, logo }) {
  const tagColors = {
    Job: { bg: "#1a0a0e", color: "#DC143C", border: "rgba(220,20,60,0.3)" },
    Internship: { bg: "#0a1020", color: "#4a9eff", border: "rgba(74,158,255,0.3)" },
    Hackathon: { bg: "#0a1a0a", color: "#4aff80", border: "rgba(74,255,128,0.3)" },
  };

  const style = tagColors[type] || tagColors.Job;

  return (
    <div style={{
      background: "#161616",
      border: "1px solid #2a2a2a",
      borderRadius: "12px",
      padding: "24px",
      display: "flex",
      flexDirection: "column",
      gap: "14px",
      transition: "border 0.2s",
      cursor: "pointer",
    }}
    onMouseEnter={e => e.currentTarget.style.border = "1px solid #DC143C"}
    onMouseLeave={e => e.currentTarget.style.border = "1px solid #2a2a2a"}
    >
      {/* Top Row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{
          width: "48px", height: "48px",
          background: "#222",
          borderRadius: "10px",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "22px"
        }}>
          {logo}
        </div>
        <span style={{
          background: style.bg,
          color: style.color,
          border: `1px solid ${style.border}`,
          padding: "4px 12px",
          borderRadius: "20px",
          fontSize: "12px",
          fontWeight: "600"
        }}>
          {type}
        </span>
      </div>

      {/* Title & Company */}
      <div>
        <h3 style={{ fontSize: "17px", fontWeight: "700", color: "#fff", marginBottom: "4px" }}>
          {title}
        </h3>
        <p style={{ fontSize: "14px", color: "#888" }}>{company}</p>
      </div>

      {/* Tags */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        <span style={{
          background: "#222", color: "#aaa",
          padding: "4px 10px", borderRadius: "6px", fontSize: "12px"
        }}>
          📍 {location}
        </span>
        <span style={{
          background: "#222", color: "#aaa",
          padding: "4px 10px", borderRadius: "6px", fontSize: "12px"
        }}>
          🏷️ {tag}
        </span>
      </div>

      {/* Footer */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "center", marginTop: "4px"
      }}>
        <span style={{ fontSize: "12px", color: "#666" }}>⏰ Deadline: {deadline}</span>
        <button style={{
          background: "#DC143C",
          color: "#fff",
          border: "none",
          padding: "8px 18px",
          borderRadius: "8px",
          fontSize: "13px",
          fontWeight: "600",
          cursor: "pointer"
        }}>
          Apply Now
        </button>
      </div>
    </div>
  );
}