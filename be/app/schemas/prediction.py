from datetime import datetime
from pydantic import BaseModel, Field


class DetectionOut(BaseModel):
    class_name: str = Field(..., examples=["cat"])
    confidence: float = Field(..., examples=[0.94])
    bbox: list[int] = Field(..., examples=[[120, 80, 320, 280]])


class ImagePredictionResponse(BaseModel):
    image_url: str = Field(..., examples=["/uploads/outputs/out_image.jpg"])
    detections: list[DetectionOut]
    inference_time_ms: float = Field(..., examples=[41.25])


class VideoPredictionResponse(BaseModel):
    video_url: str = Field(..., examples=["/uploads/outputs/out_video.mp4"])
    detections: list[DetectionOut]
    inference_time_ms: float = Field(..., examples=[1830.16])
    frames_processed: int | None = Field(default=None, examples=[214])


class PredictionHistoryItem(BaseModel):
    id: str = Field(..., examples=["a9348035-0ac2-4cd6-b6ec-cf79e03dfed0"])
    mode: str = Field(..., examples=["image"])
    file_name: str = Field(..., examples=["cat-dog.jpg"])
    thumbnail_url: str | None = Field(default=None, examples=["/uploads/thumbs/thumb_xxx.jpg"])
    output_url: str = Field(..., examples=["/uploads/outputs/out_xxx.jpg"])
    total_detections: int = Field(..., examples=[2])
    detected_classes: list[str] = Field(..., examples=[["cat", "dog"]])
    inference_time_ms: float = Field(..., examples=[47.0])
    created_at: datetime


class PredictionDetailResponse(BaseModel):
    id: str = Field(..., examples=["a9348035-0ac2-4cd6-b6ec-cf79e03dfed0"])
    mode: str = Field(..., examples=["video"])
    file_name: str = Field(..., examples=["wildlife.mp4"])
    input_url: str = Field(..., examples=["/uploads/inputs/wildlife.mp4"])
    output_url: str = Field(..., examples=["/uploads/outputs/out_wildlife.mp4"])
    thumbnail_url: str | None = Field(default=None, examples=["/uploads/thumbs/thumb_wildlife.jpg"])
    total_detections: int = Field(..., examples=[8])
    detections: list[DetectionOut]
    inference_time_ms: float = Field(..., examples=[1830.16])
    created_at: datetime