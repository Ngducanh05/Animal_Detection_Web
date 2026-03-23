from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.openapi.utils import get_openapi
from fastapi.staticfiles import StaticFiles
from sqlalchemy import text

from app.api.routes import classes_router, health_router, predictions_router, stats_router
from app.core.config import settings
from app.core.model_loader import get_model
from app.db.base import Base
from app.db.session import engine
from app.utils.file_utils import ensure_directories


@asynccontextmanager
async def lifespan(app: FastAPI):
    ensure_directories()

    if settings.database_url.startswith("postgresql"):
        with engine.begin() as connection:
            connection.execute(text('CREATE EXTENSION IF NOT EXISTS "uuid-ossp";'))

    Base.metadata.create_all(bind=engine)
    get_model()
    yield


def custom_openapi(app: FastAPI):
    if app.openapi_schema:
        return app.openapi_schema

    openapi_schema = get_openapi(
        title=settings.app_name,
        version=settings.app_version,
        summary="YOLO-based animal detection API for image, video, realtime frame, history, and analytics.",
        description=(
            "AnimalVision AI API cung cấp các chức năng nhận diện động vật bằng YOLO trên ảnh, video, "
            "và khung hình realtime. Hệ thống hỗ trợ lưu lịch sử suy luận, thống kê dashboard, "
            "và phục vụ frontend React thông qua REST API."
        ),
        routes=app.routes,
    )

    openapi_schema["info"]["contact"] = {
        "name": "AnimalVision AI",
        "email": "support@animalvision.local",
    }
    openapi_schema["info"]["license"] = {
        "name": "MIT",
    }
    openapi_schema["servers"] = [
        {"url": settings.backend_base_url, "description": "Configured backend server"},
        {"url": "http://backend:8000", "description": "Docker internal backend"},
    ]

    app.openapi_schema = openapi_schema
    return app.openapi_schema


def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        debug=settings.debug,
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url=f"{settings.api_prefix}/openapi.json",
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(health_router, prefix=settings.api_prefix)
    app.include_router(classes_router, prefix=settings.api_prefix)
    app.include_router(predictions_router, prefix=settings.api_prefix)
    app.include_router(stats_router, prefix=settings.api_prefix)

    app.mount("/uploads", StaticFiles(directory=settings.upload_root), name="uploads")

    app.openapi = lambda: custom_openapi(app)
    return app


app = create_app()