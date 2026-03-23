from pathlib import Path
import cv2
import numpy as np
from ultralytics.engine.results import Results
from app.core.config import settings
from app.core.model_loader import get_model
from app.services.draw_service import draw_detections
from app.utils.time_utils import time_block


class InferenceService:
    def __init__(self) -> None:
        self.model = get_model()

    def get_class_names(self) -> list[str]:
        names = self.model.names
        if isinstance(names, dict):
            return [names[idx] for idx in sorted(names.keys())]
        return list(names)

    def _parse_result(self, result: Results) -> list[dict]:
        detections: list[dict] = []

        boxes = result.boxes
        if boxes is None:
            return detections

        for box in boxes:
            xyxy = box.xyxy[0].tolist()
            cls_id = int(box.cls[0].item())
            conf = float(box.conf[0].item())
            class_name = self.model.names.get(cls_id, str(cls_id))
            detections.append(
                {
                    "class_id": cls_id,
                    "class_name": class_name,
                    "confidence": round(conf, 4),
                    "bbox": [int(v) for v in xyxy],
                }
            )

        detections.sort(key=lambda item: item["confidence"], reverse=True)
        return detections

    def predict_image(self, image_path: Path, save_path: Path, confidence: float | None = None) -> dict:
        confidence = confidence if confidence is not None else settings.default_confidence

        with time_block() as t:
            results = self.model.predict(source=str(image_path), conf=confidence, verbose=False)
            result = results[0]
            detections = self._parse_result(result)

            original = cv2.imread(str(image_path))
            rendered = draw_detections(original, detections)
            cv2.imwrite(str(save_path), rendered)

        return {
            "image_url": f"/{save_path.as_posix()}",
            "detections": detections,
            "inference_time_ms": t["elapsed_ms"],
        }

    def predict_frame(self, frame: np.ndarray, save_path: Path, confidence: float | None = None) -> dict:
        confidence = confidence if confidence is not None else settings.default_confidence

        with time_block() as t:
            results = self.model.predict(source=frame, conf=confidence, verbose=False)
            result = results[0]
            detections = self._parse_result(result)
            rendered = draw_detections(frame, detections)
            cv2.imwrite(str(save_path), rendered)

        return {
            "image_url": f"/{save_path.as_posix()}",
            "detections": detections,
            "inference_time_ms": t["elapsed_ms"],
        }

    def predict_video(self, video_path: Path, save_path: Path, confidence: float | None = None) -> dict:
        confidence = confidence if confidence is not None else settings.default_confidence

        capture = cv2.VideoCapture(str(video_path))
        if not capture.isOpened():
            raise ValueError("Cannot open video file")

        fps = capture.get(cv2.CAP_PROP_FPS) or 25.0
        width = int(capture.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(capture.get(cv2.CAP_PROP_FRAME_HEIGHT))

        fourcc = cv2.VideoWriter_fourcc(*settings.video_codec)
        writer = cv2.VideoWriter(str(save_path), fourcc, fps, (width, height))

        class_best: dict[str, dict] = {}
        total_frames = 0

        with time_block() as t:
            while True:
                ok, frame = capture.read()
                if not ok:
                    break

                total_frames += 1
                results = self.model.predict(source=frame, conf=confidence, verbose=False)
                detections = self._parse_result(results[0])
                rendered = draw_detections(frame, detections)
                writer.write(rendered)

                for item in detections:
                    existing = class_best.get(item["class_name"])
                    if existing is None or item["confidence"] > existing["confidence"]:
                        class_best[item["class_name"]] = item

        capture.release()
        writer.release()

        return {
            "video_url": f"/{save_path.as_posix()}",
            "detections": list(class_best.values()),
            "inference_time_ms": t["elapsed_ms"],
            "frames_processed": total_frames,
        }