from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.schemas.stats import ClassStatsItem, SummaryStatsResponse
from app.services.stats_service import StatsService

router = APIRouter(tags=["Statistics"])


@router.get(
    "/stats/summary",
    response_model=SummaryStatsResponse,
    summary="Get summary statistics",
    description="Trả về thống kê tổng quan cho dashboard: tổng số predictions, detections, class phổ biến nhất và số lượng theo mode.",
)
def get_summary_stats(db: Session = Depends(get_db)):
    return StatsService.get_summary(db)


@router.get(
    "/stats/by-class",
    response_model=list[ClassStatsItem],
    summary="Get statistics by class",
    description="Trả về số lần phát hiện theo từng class để phục vụ biểu đồ cột trên dashboard.",
)
def get_stats_by_class(db: Session = Depends(get_db)):
    return StatsService.get_stats_by_class(db)