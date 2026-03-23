from sqlalchemy import func, select
from sqlalchemy.orm import Session
from app.db.models import Prediction, PredictionDetection


class StatsService:
    @staticmethod
    def get_summary(db: Session) -> dict:
        total_predictions = db.scalar(select(func.count(Prediction.id))) or 0
        total_detections = db.scalar(select(func.coalesce(func.sum(Prediction.total_detections), 0))) or 0
        average_inference_ms = db.scalar(select(func.coalesce(func.avg(Prediction.inference_time_ms), 0))) or 0

        image_count = db.scalar(select(func.count(Prediction.id)).where(Prediction.mode == "image")) or 0
        video_count = db.scalar(select(func.count(Prediction.id)).where(Prediction.mode == "video")) or 0
        realtime_count = db.scalar(select(func.count(Prediction.id)).where(Prediction.mode == "realtime")) or 0

        most_detected_row = db.execute(
            select(
                PredictionDetection.class_name,
                func.count(PredictionDetection.id).label("count"),
            )
            .group_by(PredictionDetection.class_name)
            .order_by(func.count(PredictionDetection.id).desc())
            .limit(1)
        ).first()

        return {
            "total_predictions": int(total_predictions),
            "total_detections": int(total_detections),
            "most_detected_class": most_detected_row[0] if most_detected_row else "N/A",
            "average_inference_ms": round(float(average_inference_ms), 2),
            "image_count": int(image_count),
            "video_count": int(video_count),
            "realtime_count": int(realtime_count),
        }

    @staticmethod
    def get_stats_by_class(db: Session) -> list[dict]:
        rows = db.execute(
            select(
                PredictionDetection.class_name,
                func.count(PredictionDetection.id).label("count"),
            )
            .group_by(PredictionDetection.class_name)
            .order_by(func.count(PredictionDetection.id).desc())
        ).all()

        return [
            {
                "class_name": row[0],
                "count": int(row[1]),
            }
            for row in rows
        ]