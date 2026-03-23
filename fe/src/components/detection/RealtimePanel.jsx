import React from "react";
import DetectionResultTable from "./DetectionResultTable";
import SummaryCard from "./SummaryCard";

export default function RealtimePanel({
  videoRef,
  canvasRef,
  running,
  loading,
  result,
  onStart,
  onStop,
  onCapture,
}) {
  return (
    <div className="av-grid-2">
      <div className="av-panel av-stack-md">
        <h3>Luồng webcam</h3>

        <video
          ref={videoRef}
          className="av-preview-video"
          muted
          playsInline
          autoPlay
        />

        <canvas ref={canvasRef} hidden />

        <div className="av-actions-row">
          {!running ? (
            <button className="av-btn av-btn-primary" onClick={onStart}>
              Bật camera
            </button>
          ) : (
            <>
              <button
                className="av-btn av-btn-secondary"
                onClick={onCapture}
                disabled={loading}
              >
                {loading ? "Đang nhận diện..." : "Chụp và nhận diện"}
              </button>

              <button className="av-btn av-btn-danger" onClick={onStop}>
                Tắt camera
              </button>
            </>
          )}
        </div>
      </div>

      <div className="av-stack-lg">
        <SummaryCard result={result} />
        <DetectionResultTable detections={result?.detections || []} />
      </div>
    </div>
  );
}