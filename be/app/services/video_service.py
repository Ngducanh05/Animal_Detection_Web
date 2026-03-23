from pathlib import Path
import cv2
from app.services.inference_service import InferenceService


class VideoService:
    def __init__(self) -> None:
        self.inference_service = InferenceService()

    def create_thumbnail(self, video_path: Path, thumb_path: Path) -> None:
        capture = cv2.VideoCapture(str(video_path))
        ok, frame = capture.read()
        capture.release()
        if not ok:
            raise ValueError("Cannot read first frame from video")
        cv2.imwrite(str(thumb_path), frame)

    def run(self, video_path: Path, output_path: Path, confidence: float | None = None) -> dict:
        return self.inference_service.predict_video(video_path, output_path, confidence)