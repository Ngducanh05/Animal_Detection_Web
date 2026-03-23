from fastapi import APIRouter
from app.core.config import settings
from app.core.model_loader import get_model

router = APIRouter(tags=["Health"])


@router.get(
    "/health",
    summary="Health check",
    description="Kiểm tra trạng thái backend, phiên bản ứng dụng và trạng thái load model YOLO.",
)
def health_check() -> dict:
    model = get_model()
    return {
        "status": "ok",
        "app_name": settings.app_name,
        "version": settings.app_version,
        "model_loaded": model is not None,
    }