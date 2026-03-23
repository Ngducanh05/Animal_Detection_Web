from pathlib import Path
from PIL import Image
from app.services.inference_service import InferenceService


class ImageService:
    def __init__(self) -> None:
        self.inference_service = InferenceService()

    def create_thumbnail(self, image_path: Path, thumb_path: Path, size: tuple[int, int] = (480, 320)) -> None:
        image = Image.open(image_path)
        image.thumbnail(size)
        image.save(thumb_path)

    def run(self, image_path: Path, output_path: Path, confidence: float | None = None) -> dict:
        return self.inference_service.predict_image(image_path, output_path, confidence)