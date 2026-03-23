from functools import lru_cache
from pathlib import Path
from ultralytics import YOLO
from app.core.config import settings


@lru_cache
def get_model() -> YOLO:
    model_path = Path(settings.model_path)
    if not model_path.exists():
        raise FileNotFoundError(
            f"YOLO model not found at: {model_path.resolve()}"
        )
    return YOLO(str(model_path))