import React, { useEffect, useMemo, useState } from "react";
import ErrorState from "../components/common/ErrorState";
import LoadingSpinner from "../components/common/LoadingSpinner";
import PageHeader from "../components/common/PageHeader";
import DetectionResultTable from "../components/detection/DetectionResultTable";
import DropzoneCard from "../components/detection/DropzoneCard";
import ModeTabs from "../components/detection/ModeTabs";
import SummaryCard from "../components/detection/SummaryCard";
import VideoResultPanel from "../components/detection/VideoResultPanel";
import { predictVideo } from "../services/detection.service";
import { resolveAssetUrl } from "../services/api";

export default function VideoDetectionPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const originalUrl = useMemo(() => {
    if (!file) return "";
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    return () => {
      if (originalUrl) URL.revokeObjectURL(originalUrl);
    };
  }, [originalUrl]);

  const handleDetect = async () => {
    if (!file) {
      setError("Vui lòng chọn một tệp video trước.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await predictVideo(file);
      setResult({
        ...data,
        video_url: resolveAssetUrl(data?.video_url),
      });
    } catch (err) {
      setError(err?.message || "Đã xảy ra lỗi khi phân tích video.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="av-stack-xl">
      <PageHeader
        title="Nhận diện video"
        subtitle="Tải video lên và nhận kết quả xử lý từ backend."
        right={<ModeTabs />}
      />

      <DropzoneCard
        title="Tải video lên"
        description="Hỗ trợ MP4, AVI, MOV. Video kết quả sẽ hiển thị sau khi quá trình suy luận hoàn tất."
        accept="video/*"
        file={file}
        onFileChange={setFile}
      />

      <div className="av-actions-row">
        <button
          className="av-btn av-btn-primary"
          onClick={handleDetect}
          disabled={loading}
        >
          {loading ? "Đang xử lý video..." : "Phân tích video"}
        </button>
      </div>

      {loading ? (
        <LoadingSpinner label="Hệ thống đang phân tích video. Quá trình này có thể lâu hơn chế độ ảnh..." />
      ) : null}

      <ErrorState message={error} />

      <VideoResultPanel inputUrl={originalUrl} resultUrl={result?.video_url} />

      <SummaryCard result={result} />

      <DetectionResultTable detections={result?.detections || []} />
    </div>
  );
}