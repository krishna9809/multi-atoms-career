"use client";

export default function Navbar() {
  return (
    <nav style={{
      background: "#111",
      padding: "16px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 2px 12px rgba(220,20,60,0.15)"
    }}>
      <h1 style={{ color: "#DC143C", fontSize: "22px", fontWeight: "800", letterSpacing: "1px" }}>
        Multi Atoms <span style={{ color: "#fff" }}>Career</span>
      </h1>
      <div style={{ display: "flex", gap: "28px" }}>
        {["Jobs", "Internships", "Hackathons"].map(item => (
          <a key={item} href="#"
            style={{
              textDecoration: "none",
              color: "#ccc",
              fontWeight: "500",
              fontSize: "15px",
            }}
            onMouseEnter={e => e.target.style.color = "#DC143C"}
            onMouseLeave={e => e.target.style.color = "#ccc"}
          >
            {item}
          </a>
        ))}
      </div>
      <a href="/post" style={{ textDecoration: "none" }}>
  <button style={{
    background: "#DC143C",
    color: "#fff",
    border: "none",
    padding: "10px 22px",
    borderRadius: "8px",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "15px",
    letterSpacing: "0.5px"
  }}>
    Post Opportunity
  </button>
</a>
    </nav>
  );
}