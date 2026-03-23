import React from "react";
import { Outlet } from "react-router-dom";
import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Home" },
  { to: "/detect/image", label: "Image Detection" },
  { to: "/detect/video", label: "Video Detection" },
  { to: "/detect/realtime", label: "Realtime Detection" },
  { to: "/history", label: "History" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/about", label: "About Model" },
];

export default function Sidebar() {
  return (
    <aside className="av-sidebar">
      <div className="av-logo-block">
        <div className="av-logo-mark">AI</div>
        <div>
          <strong>AnimalVision</strong>
          <p className="av-muted">YOLO Detection Platform</p>
        </div>
      </div>

      <nav className="av-nav">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              isActive ? "av-nav-link av-nav-link-active" : "av-nav-link"
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}