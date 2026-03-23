import shutil
from pathlib import Path
from uuid import UUID

import cv2
import numpy as np
from fastapi import APIRouter, Depends, File, Form, HTTPException, Query, UploadFile
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.core.config import settings
from app.db.models import Prediction
from app.schemas.common import ErrorResponse
from app.schemas.prediction import (
    ImagePredictionResponse,
    PredictionDetailResponse,
    PredictionHistoryItem,
    VideoPredictionResponse,
)
from app.services.history_service import HistoryService
from app.services.image_service import ImageService
from app.services.video_service import VideoService
from app.utils.file_utils import (
    ALLOWED_IMAGE_EXTENSIONS,
    ALLOWED_VIDEO_EXTENSIONS,
    build_public_url,
    get_extension,
    save_upload_file,
    validate_extension,
)
router = APIRouter(tags=["Predictions"])

image_service = ImageService()
video_service = VideoService()



def _validate_size(upload_file: UploadFile) -> None:
    if upload_file.filename is None:
        raise HTTPException(status_code=400, detail="Missing file name")



def _to_history_item(item: Prediction) -> PredictionHistoryItem:
    classes = sorted({d.class_name for d in item.detections})
    return PredictionHistoryItem(
        id=str(item.id),
        mode=item.mode,
        file_name=item.file_name,
        thumbnail_url=build_public_url(Path(item.thumbnail_path)) if item.thumbnail_path else None,
        output_url=build_public_url(Path(item.output_path)),
        total_detections=item.total_detections,
        detected_classes=classes,
        inference_time_ms=item.inference_time_ms,
        created_at=item.created_at,
    )
@router.post(
    "/predict/image",
    response_model=ImagePredictionResponse,
    responses={400: {"model": ErrorResponse}, 500: {"model": ErrorResponse}},
    summary="Predict from image",
    description="Upload một ảnh và chạy YOLO để nhận diện động vật. Trả về ảnh đã vẽ bounding box, danh sách detections và thời gian suy luận.",
)
def predict_image(
    file: UploadFile = File(..., description="Image file: jpg, jpeg, png, bmp, webp"),
    confidence: float = Form(default=settings.default_confidence, description="Confidence threshold for detection"),
    db: Session = Depends(get_db),
):
    try:
        _validate_size(file)
        validate_extension(file.filename or "", ALLOWED_IMAGE_EXTENSIONS)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    try:
        _, input_path = save_upload_file(file, settings.input_root)
        output_path = settings.output_root / f"out_{input_path.name}"
        thumb_path = settings.thumb_root / f"thumb_{input_path.name}"

        result = image_service.run(input_path, output_path, confidence)
        image_service.create_thumbnail(output_path, thumb_path)

        HistoryService.create_prediction(
            db,
            mode="image",
            file_name=file.filename or input_path.name,
            input_path=input_path,
            output_path=output_path,
            thumbnail_path=thumb_path,
            detections=result["detections"],
            inference_time_ms=result["inference_time_ms"],
        )

        return result
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Image prediction failed: {exc}") from exc
@router.post(
    "/predict/video",
    response_model=VideoPredictionResponse,
    responses={400: {"model": ErrorResponse}, 500: {"model": ErrorResponse}},
    summary="Predict from video",
    description="Upload video, chạy YOLO trên từng frame, xuất video kết quả và trả về một summary detection để frontend render nhanh.",
)
def predict_video(
    file: UploadFile = File(..., description="Video file: mp4, avi, mov, mkv, webm"),
    confidence: float = Form(default=settings.default_confidence, description="Confidence threshold for detection"),
    db: Session = Depends(get_db),
):
    try:
        _validate_size(file)
        validate_extension(file.filename or "", ALLOWED_VIDEO_EXTENSIONS)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    try:
        _, input_path = save_upload_file(file, settings.input_root)
        output_path = settings.output_root / f"out_{input_path.stem}.mp4"
        thumb_path = settings.thumb_root / f"thumb_{input_path.stem}.jpg"

        result = video_service.run(input_path, output_path, confidence)
        video_service.create_thumbnail(output_path, thumb_path)

        HistoryService.create_prediction(
            db,
            mode="video",
            file_name=file.filename or input_path.name,
            input_path=input_path,
            output_path=output_path,
            thumbnail_path=thumb_path,
            detections=result["detections"],
            inference_time_ms=result["inference_time_ms"],
        )

        return result
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Video prediction failed: {exc}") from exc
@router.post(
    "/predict/realtime-frame",
    response_model=ImagePredictionResponse,
    responses={400: {"model": ErrorResponse}, 500: {"model": ErrorResponse}},
    summary="Predict from realtime frame",
    description="Nhận một khung hình từ webcam frontend, chạy YOLO và trả về ảnh đã vẽ box cùng danh sách detections.",
)
def predict_realtime_frame(
    file: UploadFile = File(..., description="Realtime frame image file"),
    confidence: float = Form(default=settings.default_confidence, description="Confidence threshold for detection"),
    db: Session = Depends(get_db),
):
    try:
        _validate_size(file)
        validate_extension(file.filename or "frame.jpg", ALLOWED_IMAGE_EXTENSIONS)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    try:
        ext = get_extension(file.filename or "frame.jpg") or ".jpg"
        input_path = settings.input_root / f"frame_{Path(file.filename or 'frame').stem}{ext}"
        with input_path.open("wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        output_path = settings.output_root / f"realtime_{input_path.name}"
        thumb_path = settings.thumb_root / f"thumb_{input_path.name}"

        raw_bytes = input_path.read_bytes()
        array = np.frombuffer(raw_bytes, dtype=np.uint8)
        frame = cv2.imdecode(array, cv2.IMREAD_COLOR)
        if frame is None:
            raise ValueError("Invalid realtime frame")

        result = image_service.inference_service.predict_frame(frame, output_path, confidence)
        image_service.create_thumbnail(output_path, thumb_path)

        HistoryService.create_prediction(
            db,
            mode="realtime",
            file_name=file.filename or input_path.name,
            input_path=input_path,
            output_path=output_path,
            thumbnail_path=thumb_path,
            detections=result["detections"],
            inference_time_ms=result["inference_time_ms"],
        )

        return result
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Realtime frame prediction failed: {exc}") from exc
@router.get(
    "/predictions",
    response_model=list[PredictionHistoryItem],
    summary="List predictions",
    description="Trả về lịch sử suy luận. Có thể lọc theo mode và keyword file name.",
)
def list_predictions(
    mode: str | None = Query(default=None, description="Filter by mode: image | video | realtime"),
    keyword: str | None = Query(default=None, description="Search by file name"),
    db: Session = Depends(get_db),
):
    items = HistoryService.list_predictions(db, mode=mode, keyword=keyword)
    return [_to_history_item(item) for item in items]


@router.get(
    "/predictions/{prediction_id}",
    response_model=PredictionDetailResponse,
    responses={404: {"model": ErrorResponse}},
    summary="Get prediction detail",
    description="Trả về chi tiết một prediction theo UUID, bao gồm input, output và toàn bộ detections.",
)
def get_prediction_detail(prediction_id: str, db: Session = Depends(get_db)):
    item = HistoryService.get_prediction(db, UUID(prediction_id))
    if item is None:
        raise HTTPException(status_code=404, detail="Prediction not found")

    detections = [
        {
            "class_name": d.class_name,
            "confidence": d.confidence,
            "bbox": [d.x1, d.y1, d.x2, d.y2],
        }
        for d in item.detections
    ]

    return PredictionDetailResponse(
        id=str(item.id),
        mode=item.mode,
        file_name=item.file_name,
        input_url=build_public_url(Path(item.input_path)),
        output_url=build_public_url(Path(item.output_path)),
        thumbnail_url=build_public_url(Path(item.thumbnail_path)) if item.thumbnail_path else None,
        total_detections=item.total_detections,
        detections=detections,
        inference_time_ms=item.inference_time_ms,
        created_at=item.created_at,
    )