import React from "react";
import { Outlet } from "react-router-dom";

export default function HistoryFilterBar({ mode, setMode, keyword, setKeyword }) {
  return (
    <div className="av-filter-bar">
      <select value={mode} onChange={(e) => setMode(e.target.value)} className="av-input">
        <option value="">All modes</option>
        <option value="image">Image</option>
        <option value="video">Video</option>
        <option value="realtime">Realtime</option>
      </select>
      <input
        className="av-input"
        type="text"
        placeholder="Search by file name..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
    </div>
  );
}