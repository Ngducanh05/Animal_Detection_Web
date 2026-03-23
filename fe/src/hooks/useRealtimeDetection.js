import { useEffect, useRef, useState } from "react";
import { predictRealtimeFrame } from "../services/detection.service";

export function useRealtimeDetection({ intervalMs = 1000, confidence = 0.25 } = {}) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const timerRef = useRef(null);
  const streamRef = useRef(null);

  const [running, setRunning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const startCamera = async () => {
    try {
      setError("");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setRunning(true);
    } catch (err) {
      setError(err.message || "Cannot access webcam");
    }
  };

  const stopCamera = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setRunning(false);
  };

  const captureAndDetect = async () => {
    if (!videoRef.current || !canvasRef.current || loading) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    setLoading(true);
    canvas.toBlob(async (blob) => {
      if (!blob) {
        setLoading(false);
        return;
      }
      try {
        const data = await predictRealtimeFrame(blob, confidence);
        setResult(data);
      } catch (err) {
        setError(err.message || "Realtime inference failed");
      } finally {
        setLoading(false);
      }
    }, "image/jpeg", 0.92);
  };

  useEffect(() => {
    if (!running) return;
    timerRef.current = setInterval(captureAndDetect, intervalMs);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running, intervalMs, confidence]);

  useEffect(() => {
    return () => stopCamera();
  }, []);

  return {
    videoRef,
    canvasRef,
    running,
    loading,
    error,
    result,
    startCamera,
    stopCamera,
    captureAndDetect,
  };
}