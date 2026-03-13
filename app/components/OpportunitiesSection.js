"use client";
import { useEffect, useState } from "react";
import OpportunityCard from "./OpportunityCard";

export default function OpportunitiesSection() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch('/api/opportunities')
      .then(res => res.json())
      .then(data => {
        setOpportunities(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const searchQuery = typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("search")?.toLowerCase() || ""
    : "";

const filtered = opportunities.filter(o => {
  const matchesFilter = filter === "All" || o.type === filter.slice(0, -1);
  const matchesSearch = !searchQuery ||
    o.title.toLowerCase().includes(searchQuery) ||
    o.company.toLowerCase().includes(searchQuery) ||
    o.tag.toLowerCase().includes(searchQuery) ||
    o.location.toLowerCase().includes(searchQuery);
  return matchesFilter && matchesSearch;
});

  return (
    <section style={{ padding: "60px 40px", background: "#0d0d0d" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2 style={{ fontSize: "32px", fontWeight: "800", color: "#fff" }}>
          Latest <span style={{ color: "#DC143C" }}>Opportunities</span>
        </h2>
        <p style={{ color: "#666", marginTop: "10px", fontSize: "15px" }}>
          Handpicked for students — updated daily
        </p>
      </div>

      {/* Filter Buttons */}
      <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginBottom: "36px", flexWrap: "wrap" }}>
        {["All", "Jobs", "Internships", "Hackathons"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background: filter === f ? "#DC143C" : "#1a1a1a",
            color: "#fff",
            border: "1px solid #333",
            padding: "8px 22px",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer"
          }}>
            {f}
          </button>
        ))}
      </div>

      {/* Loading State */}
      {loading && (
        <div style={{ textAlign: "center", color: "#666", fontSize: "16px", padding: "60px" }}>
          Loading opportunities...
        </div>
      )}

      {/* Empty State */}
      {!loading && opportunities.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>📭</div>
          <p style={{ color: "#666", fontSize: "16px" }}>No opportunities yet. Be the first to post one!</p>
        </div>
      )}

      {/* Cards Grid */}
      {!loading && (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
          maxWidth: "1100px",
          margin: "0 auto"
        }}>
          {filtered.map((opp) => (
            <OpportunityCard key={opp.id} {...opp} applyLink={opp.apply_link} />
          ))}
        </div>
      )}
    </section>
  );
}