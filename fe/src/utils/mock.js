export const mockHistory = [
  {
    id: "pred-001",
    mode: "image",
    file_name: "cat-dog.jpg",
    total_detections: 2,
    detected_classes: ["cat", "dog"],
    inference_time_ms: 47,
    created_at: "2026-03-12T09:00:00Z",
    thumbnail_url: "https://placehold.co/600x400?text=Image+Result",
    output_url: "https://placehold.co/600x400?text=Detected+Image",
  },
  {
    id: "pred-002",
    mode: "video",
    file_name: "wildlife.mp4",
    total_detections: 8,
    detected_classes: ["deer", "dog"],
    inference_time_ms: 1830,
    created_at: "2026-03-12T10:30:00Z",
    thumbnail_url: "https://placehold.co/600x400?text=Video+Preview",
    output_url: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
];

export const mockSummary = {
  total_predictions: 128,
  total_detections: 412,
  most_detected_class: "dog",
  average_inference_ms: 96,
  image_count: 74,
  video_count: 31,
  realtime_count: 23,
};

export const mockClassStats = [
  { class_name: "dog", count: 148 },
  { class_name: "cat", count: 97 },
  { class_name: "deer", count: 63 },
  { class_name: "bird", count: 54 },
  { class_name: "horse", count: 50 },
];