import React from "react";
import ErrorState from "../components/common/ErrorState";
import PageHeader from "../components/common/PageHeader";
import ModeTabs from "../components/detection/ModeTabs";
import RealtimePanel from "../components/detection/RealtimePanel";
import { useRealtimeDetection } from "../hooks/useRealtimeDetection";

export default function RealtimeDetectionPage() {
  const confidence = 0.25;

  const {
    videoRef,
    canvasRef,
    running,
    loading,
    error,
    result,
    startCamera,
    stopCamera,
    captureAndDetect,
  } = useRealtimeDetection({ intervalMs: 1500, confidence });

  return (
    <div className="av-stack-xl">
      <PageHeader
        title="Nhận diện thời gian thực"
        subtitle="Sử dụng webcam làm nguồn khung hình trực tiếp để chạy suy luận YOLO."
        right={<ModeTabs />}
      />

      <ErrorState message={error} />

      <RealtimePanel
        videoRef={videoRef}
        canvasRef={canvasRef}
        running={running}
        loading={loading}
        result={result}
        onStart={startCamera}
        onStop={stopCamera}
        onCapture={captureAndDetect}
      />
    </div>
  );
}