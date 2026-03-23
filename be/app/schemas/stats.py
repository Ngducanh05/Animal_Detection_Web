from pydantic import BaseModel, Field


class SummaryStatsResponse(BaseModel):
    total_predictions: int = Field(..., examples=[128])
    total_detections: int = Field(..., examples=[412])
    most_detected_class: str = Field(..., examples=["dog"])
    average_inference_ms: float = Field(..., examples=[96.0])
    image_count: int = Field(..., examples=[74])
    video_count: int = Field(..., examples=[31])
    realtime_count: int = Field(..., examples=[23])


class ClassStatsItem(BaseModel):
    class_name: str = Field(..., examples=["dog"])
    count: int = Field(..., examples=[148])