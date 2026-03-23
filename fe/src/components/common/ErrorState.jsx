import React from "react";
import { Outlet } from "react-router-dom";

export default function ErrorState({ message }) {
  if (!message) return null;

  return (
    <div className="av-error-box">
      <strong>Error</strong>
      <p>{message}</p>
    </div>
  );
}