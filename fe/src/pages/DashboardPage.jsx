import React from "react";
import { Outlet } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import PageHeader from "../components/common/PageHeader";
import StatCard from "../components/common/StatCard";
import ClassBarChart from "../components/charts/ClassBarChart";
import ModePieChart from "../components/charts/ModePieChart";
import { fetchStatsByClass, fetchSummaryStats } from "../services/history.service";
import { mockClassStats, mockSummary } from "../utils/mock";

export default function DashboardPage() {
  const [summary, setSummary] = useState(mockSummary);
  const [classData, setClassData] = useState(mockClassStats);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const summaryData = await fetchSummaryStats();
        const classStatsData = await fetchStatsByClass();
        if (active) {
          setSummary(summaryData || mockSummary);
          setClassData(Array.isArray(classStatsData) ? classStatsData : mockClassStats);
        }
      } catch {
        if (active) {
          setSummary(mockSummary);
          setClassData(mockClassStats);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const modePieData = useMemo(
    () => [
      { name: "Image", value: summary.image_count || 0 },
      { name: "Video", value: summary.video_count || 0 },
      { name: "Realtime", value: summary.realtime_count || 0 },
    ],
    [summary]
  );

  return (
    <div className="av-stack-xl">
      <PageHeader
        title="Analytics Dashboard"
        subtitle="Track the overall detection workflow and analyze class distribution."
      />

      <section className="av-grid-4">
        <StatCard label="Total Predictions" value={summary.total_predictions} hint="All processed tasks" />
        <StatCard label="Total Detections" value={summary.total_detections} hint="All detected objects" />
        <StatCard label="Most Detected Class" value={summary.most_detected_class} hint="Highest frequency label" />
        <StatCard label="Avg Inference" value={`${summary.average_inference_ms} ms`} hint="Average execution time" />
      </section>

      <section className="av-grid-2">
        <ClassBarChart data={classData} />
        <ModePieChart data={modePieData} />
      </section>
    </div>
  );
}