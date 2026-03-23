import React from "react";
import { Outlet } from "react-router-dom";

export default function VideoResultPanel({ inputUrl, resultUrl }) {
  return (
    <div className="av-grid-2">
      <div className="av-panel">
        <h3>Original Video</h3>
        {inputUrl ? (
          <video className="av-preview-video" src={inputUrl} controls />
        ) : (
          <p className="av-muted">Upload a video to preview.</p>
        )}
      </div>
      <div className="av-panel">
        <h3>Processed Video</h3>
        {resultUrl ? (
          <video className="av-preview-video" src={resultUrl} controls />
        ) : (
          <p className="av-muted">Processed output will appear here.</p>
        )}
      </div>
    </div>
  );
}