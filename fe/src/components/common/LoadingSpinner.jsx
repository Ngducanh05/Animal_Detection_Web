import React from "react";
import { Outlet } from "react-router-dom";

export default function LoadingSpinner({ label = "Loading..." }) {
  return (
    <div className="av-center av-gap-sm">
      <div className="av-spinner" />
      <span className="av-muted">{label}</span>
    </div>
  );
}