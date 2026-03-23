import React, { useEffect, useMemo, useState } from "react";
import ErrorState from "../components/common/ErrorState";
import LoadingSpinner from "../components/common/LoadingSpinner";
import PageHeader from "../components/common/PageHeader";
import DetectionResultTable from "../components/detection/DetectionResultTable";
import DropzoneCard from "../components/detection/DropzoneCard";
import ImageComparePanel from "../components/detection/ImageComparePanel";
import ModeTabs from "../components/detection/ModeTabs";
import SummaryCard from "../components/detection/SummaryCard";
import { predictImage } from "../services/detection.service";
import { resolveAssetUrl } from "../services/api";

export default function ImageDetectionPage() {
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
      setError("Vui lòng chọn một tệp ảnh trước.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await predictImage(file);
      setResult({
        ...data,
        image_url: resolveAssetUrl(data?.image_url),
      });
    } catch (err) {
      setError(err?.message || "Đã xảy ra lỗi khi nhận diện ảnh.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="av-stack-xl">
      <PageHeader
        title="Nhận diện ảnh"
        subtitle="Tải ảnh lên và chạy suy luận YOLO thông qua API backend."
        right={<ModeTabs />}
      />

      <DropzoneCard
        title="Tải ảnh lên"
        description="Hỗ trợ JPG, JPEG, PNG. Nhấn vào khung này để chọn tệp ảnh."
        accept="image/*"
        file={file}
        onFileChange={setFile}
      />

      <div className="av-actions-row">
        <button
          className="av-btn av-btn-primary"
          onClick={handleDetect}
          disabled={loading}
        >
          {loading ? "Đang phân tích..." : "Nhận diện động vật"}
        </button>
      </div>

      {loading ? <LoadingSpinner label="Mô hình đang phân tích ảnh..." /> : null}

      <ErrorState message={error} />

      <ImageComparePanel originalUrl={originalUrl} resultUrl={result?.image_url} />

      <SummaryCard result={result} />

      <DetectionResultTable detections={result?.detections || []} />
    </div>
  );
}