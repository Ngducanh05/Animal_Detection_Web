import React from "react";

export default function ImageComparePanel({ originalUrl, resultUrl, isLoading = false }) {
  return (
    <div className="av-grid-2">
      {/* Cột ảnh gốc */}
      <div className="av-panel">
        <h3>Original Image</h3>
        {originalUrl ? (
          <img className="av-preview-image" src={originalUrl} alt="Original" />
        ) : (
          <div className="av-muted">No image selected.</div>
        )}
      </div>

      {/* Cột kết quả AI */}
      <div className={`av-panel ${isLoading ? "skeleton" : ""}`}>
        <h3>Detected Result</h3>
        {isLoading ? (
          <div className="av-preview-image skeleton"></div>
        ) : resultUrl ? (
          <img className="av-preview-image" src={resultUrl} alt="Result" />
        ) : (
          <div className="av-muted">Inference result will appear here.</div>
        )}
      </div>
    </div>
  );
}