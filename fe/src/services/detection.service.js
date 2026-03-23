import { api } from "./api";

export async function predictImage(file, confidence = 0.25) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("confidence", confidence);

  const { data } = await api.post("/predict/image", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return data;
}

export async function predictVideo(file, confidence = 0.25) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("confidence", confidence);

  const { data } = await api.post("/predict/video", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return data;
}

export async function predictRealtimeFrame(blob, confidence = 0.25) {
  const formData = new FormData();
  formData.append("file", blob, "frame.jpg");
  formData.append("confidence", confidence);

  const { data } = await api.post("/predict/realtime-frame", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return data;
}

export async function getClasses() {
  const { data } = await api.get("/classes");
  return data;
}

export async function getHealth() {
  const { data } = await api.get("/health");
  return data;
}