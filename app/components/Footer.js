export default function Footer() {
  return (
    <footer style={{
      background: "#0a0a0a",
      borderTop: "1px solid #1f1f1f",
      padding: "60px 40px 30px",
      color: "#fff"
    }}>

      {/* Top Section */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr 1fr",
        gap: "40px",
        maxWidth: "1100px",
        margin: "0 auto",
        paddingBottom: "40px",
        borderBottom: "1px solid #1f1f1f"
      }}>

        {/* Brand Column */}
        <div>
          <h2 style={{ color: "#DC143C", fontSize: "20px", fontWeight: "800", marginBottom: "12px" }}>
            Multi Atoms <span style={{ color: "#fff" }}>Career</span>
          </h2>
          <p style={{ color: "#666", fontSize: "14px", lineHeight: "1.7", maxWidth: "260px" }}>
            Your one-stop platform for Jobs, Internships & Hackathons. Built exclusively for students.
          </p>
          <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
            {["𝕏", "in", "yt"].map(icon => (
              <div key={icon} style={{
                width: "36px", height: "36px",
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                borderRadius: "8px",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer",
                fontSize: "13px",
                color: "#aaa",
                fontWeight: "700"
              }}>
                {icon}
              </div>
            ))}
          </div>
        </div>

        {/* Explore Column */}
        <div>
          <h4 style={{ color: "#fff", fontSize: "14px", fontWeight: "700",
            marginBottom: "16px", textTransform: "uppercase", letterSpacing: "1px" }}>
            Explore
          </h4>
          {["Jobs", "Internships", "Hackathons", "Remote Work", "Fresher Jobs"].map(link => (
            <div key={link} style={{ marginBottom: "10px" }}>
              <a href="#" style={{ color: "#666", fontSize: "14px", textDecoration: "none" }}>
                {link}
              </a>
            </div>
          ))}
        </div>

        {/* Company Column */}
        <div>
          <h4 style={{ color: "#fff", fontSize: "14px", fontWeight: "700",
            marginBottom: "16px", textTransform: "uppercase", letterSpacing: "1px" }}>
            Company
          </h4>
          {["About Us", "Contact", "Blog", "Careers", "Press"].map(link => (
            <div key={link} style={{ marginBottom: "10px" }}>
              <a href="#" style={{ color: "#666", fontSize: "14px", textDecoration: "none" }}>
                {link}
              </a>
            </div>
          ))}
        </div>

        {/* Support Column */}
        <div>
          <h4 style={{ color: "#fff", fontSize: "14px", fontWeight: "700",
            marginBottom: "16px", textTransform: "uppercase", letterSpacing: "1px" }}>
            Support
          </h4>
          {["FAQ", "Privacy Policy", "Terms of Service", "Report a Bug", "Feedback"].map(link => (
            <div key={link} style={{ marginBottom: "10px" }}>
              <a href="#" style={{ color: "#666", fontSize: "14px", textDecoration: "none" }}>
                {link}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
        paddingTop: "24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px"
      }}>
        <p style={{ color: "#444", fontSize: "13px" }}>
          © 2025 Multi Atoms Career. All rights reserved.
        </p>
        <p style={{ color: "#444", fontSize: "13px" }}>
          Made with ❤️ for Students in India
        </p>
      </div>

    </footer>
  );
}