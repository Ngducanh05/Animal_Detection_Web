from app.api.routes.health import router as health_router
from app.api.routes.classes import router as classes_router
from app.api.routes.predictions import router as predictions_router
from app.api.routes.stats import router as stats_router

__all__ = [
    "health_router",
    "classes_router",
    "predictions_router",
    "stats_router",
]