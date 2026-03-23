import React from "react";

export default function EmptyState({ title, description, icon }) {
  return (
    <div className="av-panel av-empty-state">
      {/* Thêm một vùng chứa icon nếu có */}
      {icon && <div className="av-empty-icon" style={{fontSize: '40px', marginBottom: '16px'}}>{icon}</div>}
      <h3>{title}</h3>
      <p className="av-muted">{description}</p>
    </div>
  );
}