import React from "react";
import { formatPercent } from "../../utils/format";

export default function DetectionResultTable({
  detections = [],
  isLoading = false,
}) {
  return (
    <div className="av-panel">
      <h3>Kết quả nhận diện</h3>

      <div className="av-table-wrap">
        <table className={`av-table ${isLoading ? "skeleton" : ""}`}>
          <thead>
            <tr>
              <th>#</th>
              <th>Lớp</th>
              <th>Độ tin cậy</th>
              <th>Bounding Box</th>
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              [1, 2, 3].map((i) => (
                <tr key={i}>
                  <td><div className="skeleton-text"></div></td>
                  <td><div className="skeleton-text"></div></td>
                  <td><div className="skeleton-text"></div></td>
                  <td><div className="skeleton-text"></div></td>
                </tr>
              ))
            ) : detections.length === 0 ? (
              <tr>
                <td colSpan="4" className="av-muted av-center-cell">
                  Chưa có dữ liệu nhận diện.
                </td>
              </tr>
            ) : (
              detections.map((item, index) => (
                <tr key={`${item.class_name}-${index}`}>
                  <td>{index + 1}</td>
                  <td>{item.class_name}</td>
                  <td>{formatPercent(item.confidence)}</td>
                  <td>{Array.isArray(item.bbox) ? item.bbox.join(", ") : "--"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}