import React from "react";
import { Outlet } from "react-router-dom";

export default function PageHeader({ title, subtitle, right }) {
  return (
    <div className="av-page-header">
      <div>
        <h1>{title}</h1>
        {subtitle ? <p className="av-muted">{subtitle}</p> : null}
      </div>
      {right ? <div>{right}</div> : null}
    </div>
  );
}