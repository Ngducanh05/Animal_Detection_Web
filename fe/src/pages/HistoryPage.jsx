import React from "react";
import { Outlet } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import EmptyState from "../components/common/EmptyState";
import PageHeader from "../components/common/PageHeader";
import HistoryCard from "../components/history/HistoryCard";
import HistoryFilterBar from "../components/history/HistoryFilterBar";
import { fetchPredictions } from "../services/history.service";
import { mockHistory } from "../utils/mock";

export default function HistoryPage() {
  const [items, setItems] = useState([]);
  const [mode, setMode] = useState("");
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const data = await fetchPredictions();
        if (active) setItems(Array.isArray(data) ? data : data.items || []);
      } catch {
        if (active) setItems(mockHistory);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const okMode = mode ? item.mode === mode : true;
      const okKeyword = keyword
        ? item.file_name?.toLowerCase().includes(keyword.toLowerCase())
        : true;
      return okMode && okKeyword;
    });
  }, [items, mode, keyword]);

  return (
    <div className="av-stack-xl">
      <PageHeader
        title="Detection History"
        subtitle="Review previously processed image, video, and realtime detection records."
      />

      <HistoryFilterBar
        mode={mode}
        setMode={setMode}
        keyword={keyword}
        setKeyword={setKeyword}
      />

      {filteredItems.length === 0 ? (
        <EmptyState title="No history found" description="Run an inference first to populate the history page." />
      ) : (
        <div className="av-history-grid">
          {filteredItems.map((item) => (
            <HistoryCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}