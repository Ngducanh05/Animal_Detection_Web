from fastapi import APIRouter
from app.services.inference_service import InferenceService

router = APIRouter(tags=["Classes"])


@router.get(
    "/classes",
    summary="Get model classes",
    description="Trả về danh sách class mà model YOLO hiện tại có thể nhận diện.",
)
def get_classes() -> dict:
    service = InferenceService()
    return {"classes": service.get_class_names()}