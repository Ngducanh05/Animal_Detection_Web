import React from "react";
import { Outlet } from "react-router-dom";

import { classNames } from "../../utils/format";

export default function StatusBadge({ status }) {
  return <span className={classNames("av-badge", `av-badge-${status}`)}>{status}</span>;
}