"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Hero() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/?search=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <section style={{
      background: "linear-gradient(135deg, #111 0%, #1a0a0e 60%, #2a0a12 100%)",
      padding: "90px 40px 0px 40px",
      textAlign: "center",
      color: "#fff",
    }}>
      <div style={{
        display: "inline-block",
        background: "rgba(220,20,60,0.12)",
        border: "1px solid rgba(220,20,60,0.3)",
        borderRadius: "20px",
        padding: "6px 18px",
        fontSize: "13px",
        color: "#DC143C",
        fontWeight: "600",
        marginBottom: "24px",
        letterSpacing: "1px"
      }}>
        🚀 FOR STUDENTS · BY STUDENTS
      </div>

      <h2 style={{
        fontSize: "48px",
        fontWeight: "900",
        marginBottom: "16px",
        lineHeight: "1.15"
      }}>
        Launch Your Career with{" "}
        <span style={{ color: "#DC143C" }}>Multi Atoms Career</span>
      </h2>

      <p style={{
        fontSize: "18px",
        color: "#aaa",
        maxWidth: "560px",
        margin: "0 auto 40px"
      }}>
        Discover Jobs, Internships & Hackathons curated exclusively for students
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search opportunities, companies, skills..."
          style={{
            padding: "15px 22px",
            borderRadius: "8px",
            border: "2px solid #333",
            fontSize: "15px",
            width: "380px",
            outline: "none",
            background: "#1a1a1a",
            color: "#fff"
          }}
        />
        <button onClick={handleSearch} style={{
          background: "#DC143C",
          color: "#fff",
          border: "none",
          padding: "15px 32px",
          borderRadius: "8px",
          fontWeight: "700",
          fontSize: "16px",
          cursor: "pointer",
          letterSpacing: "0.5px"
        }}>
          Search
        </button>
      </div>

      <div style={{ marginTop: "32px", display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
        {["💼 Jobs", "🎓 Internships", "⚡ Hackathons", "🌐 Remote"].map(tag => (
          <span key={tag} onClick={() => router.push(`/?search=${tag.split(" ")[1]}`)} style={{
            background: "rgba(220,20,60,0.1)",
            border: "1px solid rgba(220,20,60,0.25)",
            color: "#fff",
            padding: "7px 18px",
            borderRadius: "20px",
            fontSize: "13px",
            cursor: "pointer",
            fontWeight: "500"
          }}>
            {tag}
          </span>
        ))}
      </div>

      <div style={{
        marginTop: "56px",
        display: "flex",
        justifyContent: "center",
        gap: "48px",
        flexWrap: "wrap"
      }}>
        {[
          { number: "500+", label: "Opportunities" },
          { number: "200+", label: "Companies" },
          { number: "10k+", label: "Students Placed" }
        ].map(stat => (
          <div key={stat.label}>
            <div style={{ fontSize: "32px", fontWeight: "800", color: "#DC143C" }}>{stat.number}</div>
            <div style={{ fontSize: "14px", color: "#888", marginTop: "4px" }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{
        height: "3px",
        background: "#DC143C",
        marginTop: "156px",
        width: "100%"
      }} />
    </section>
  );
}