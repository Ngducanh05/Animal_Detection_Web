import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function ClassBarChart({ data = [] }) {
  if (!data || data.length === 0) {
    return (
      <div className="av-panel av-chart-panel skeleton">
        <h3 style={{ marginBottom: "20px" }}>Số lượng theo lớp</h3>
        <div style={{ height: "300px" }}></div>
      </div>
    );
  }

  return (
    <div className="av-panel av-chart-panel">
      <h3 style={{ marginBottom: "20px", color: "var(--text-main)" }}>
        Số lượng phát hiện theo lớp
      </h3>

      <div className="av-chart-box" style={{ height: "300px", width: "100%" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.1)"
              vertical={false}
            />
            <XAxis
              dataKey="class_name"
              stroke="var(--text-muted)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="var(--text-muted)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid var(--border)",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}