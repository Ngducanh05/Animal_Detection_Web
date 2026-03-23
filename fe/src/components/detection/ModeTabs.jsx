import { Link, useLocation } from "react-router-dom";
import { classNames } from "../../utils/format";
import React from "react";
import { Outlet } from "react-router-dom";


const tabs = [
  { to: "/detect/image", label: "Image" },
  { to: "/detect/video", label: "Video" },
  { to: "/detect/realtime", label: "Realtime" },
];

export default function ModeTabs() {
  const location = useLocation();

  return (
    <div className="av-tabs">
      {tabs.map((tab) => (
        <Link
          key={tab.to}
          to={tab.to}
          className={classNames(
            "av-tab",
            location.pathname === tab.to && "av-tab-active"
          )}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}