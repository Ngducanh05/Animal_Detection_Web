import React from "react";
import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Topbar() {
  return (
    <header className="av-topbar">
      <div>
        <strong>AnimalVision AI</strong>
        <p className="av-muted">Multi-mode Animal Detection Experience</p>
      </div>
      <div className="av-topbar-actions">
        <Link className="av-btn av-btn-secondary" to="/dashboard">
          View Dashboard
        </Link>
        <Link className="av-btn av-btn-primary" to="/detect/image">
          Try Now
        </Link>
      </div>
    </header>
  );
}