import React from "react";

export default function StatCard({ label, value, hint }) {
  return (
    <div className="av-stat-card">
      <span className="av-stat-label">{label}</span>
      <strong className="av-stat-value">{value}</strong>
      {hint ? <small className="av-muted">{hint}</small> : null}
    </div>
  );
}