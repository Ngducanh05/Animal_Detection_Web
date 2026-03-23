import React from "react";
import { formatNumber } from "../../utils/format";

export default function SummaryCard({ result }) {
  if (!result) return null;

  const detections = result.detections || [];
  const classCountMap = detections.reduce((acc, item) => {
    acc[item.class_name] = (acc[item.class_name] || 0) + 1;
    return acc;
  }, {});

  const classEntries = Object.entries(classCountMap);

  return (
    <div className="av-panel">
      <h3>Tóm tắt kết quả</h3>

      <div className="av-summary-grid">
        <div className="av-summary-item">
          <span>Tổng số đối tượng</span>
          <strong>{formatNumber(detections.length)}</strong>
        </div>

        <div className="av-summary-item">
          <span>Thời gian suy luận</span>
          <strong>{result.inference_time_ms || 0} ms</strong>
        </div>

        <div className="av-summary-item av-summary-item-wide">
          <span>Lớp đã phát hiện</span>
          <strong>
            {classEntries.length > 0
              ? classEntries.map(([name, count]) => `${name}: ${count}`).join(" • ")
              : "Không phát hiện động vật"}
          </strong>
        </div>
      </div>
    </div>
  );
}