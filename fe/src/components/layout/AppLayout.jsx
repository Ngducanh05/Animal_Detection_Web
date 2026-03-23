import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";




export default function AppLayout() {
  return (
    <div className="av-shell">
      <Sidebar />
      <div className="av-main-wrap">
        <Topbar />
        <main className="av-main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}