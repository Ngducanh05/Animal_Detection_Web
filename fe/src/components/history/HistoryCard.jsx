import { formatDateTime } from "../../utils/format";
import React from "react";

export default function HistoryCard({ item }) {
  return (
    <div className="av-history-card">
      {item.thumbnail_url ? (
        <img src={item.thumbnail_url} alt={item.file_name} className="av-history-thumb" />
      ) : (
        <div className="av-history-thumb av-history-thumb-placeholder">
          No preview
        </div>
      )}

      <div className="av-history-body">
        <div className="av-history-top">
          <h3>{item.file_name}</h3>
          <span className="av-badge av-badge-info">{item.mode}</span>
        </div>

        <p className="av-muted">{formatDateTime(item.created_at)}</p>
        <p>
          {item.total_detections} detections •{" "}
          {item.detected_classes?.join(", ") || "No class data"}
        </p>
        <small className="av-muted">Inference: {item.inference_time_ms} ms</small>
      </div>
    </div>
  );
}