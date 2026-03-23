import uuid
from pathlib import Path

from sqlalchemy import desc, select
from sqlalchemy.orm import Session, selectinload

from app.db.models import Prediction, PredictionDetection


class HistoryService:
    @staticmethod
    def create_prediction(
        db: Session,
        *,
        mode: str,
        file_name: str,
        input_path: Path,
        output_path: Path,
        thumbnail_path: Path | None,
        detections: list[dict],
        inference_time_ms: float,
    ) -> Prediction:
        prediction = Prediction(
            mode=mode,
            file_name=file_name,
            input_path=input_path.as_posix(),
            output_path=output_path.as_posix(),
            thumbnail_path=thumbnail_path.as_posix() if thumbnail_path else None,
            total_detections=len(detections),
            inference_time_ms=inference_time_ms,
        )
        db.add(prediction)
        db.flush()

        for item in detections:
            x1, y1, x2, y2 = item["bbox"]
            db.add(
                PredictionDetection(
                    prediction_id=prediction.id,
                    class_name=item["class_name"],
                    confidence=item["confidence"],
                    x1=x1,
                    y1=y1,
                    x2=x2,
                    y2=y2,
                )
            )

        db.commit()
        db.refresh(prediction)
        return prediction

    @staticmethod
    def list_predictions(db: Session, mode: str | None = None, keyword: str | None = None) -> list[Prediction]:
        stmt = select(Prediction).options(selectinload(Prediction.detections)).order_by(desc(Prediction.created_at))

        if mode:
            stmt = stmt.where(Prediction.mode == mode)
        if keyword:
            stmt = stmt.where(Prediction.file_name.ilike(f"%{keyword}%"))

        return list(db.scalars(stmt).all())

    @staticmethod
    def get_prediction(db: Session, prediction_id: uuid.UUID) -> Prediction | None:
        stmt = (
            select(Prediction)
            .where(Prediction.id == prediction_id)
            .options(selectinload(Prediction.detections))
        )
        return db.scalar(stmt)