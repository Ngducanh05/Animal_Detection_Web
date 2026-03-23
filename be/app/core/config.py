from functools import lru_cache
from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_name: str = Field(default="AnimalVision AI API", alias="APP_NAME")
    app_version: str = Field(default="1.0.0", alias="APP_VERSION")
    debug: bool = Field(default=True, alias="DEBUG")
    host: str = Field(default="0.0.0.0", alias="HOST")
    port: int = Field(default=8000, alias="PORT")
    api_prefix: str = Field(default="/api", alias="API_PREFIX")

    database_url: str = Field(default="sqlite:///./animalvision.db", alias="DATABASE_URL")
    model_path: str = Field(default="./models/animal_yolo.pt", alias="MODEL_PATH")

    upload_dir: str = Field(default="./uploads", alias="UPLOAD_DIR")
    input_dir: str = Field(default="inputs", alias="INPUT_DIR")
    output_dir: str = Field(default="outputs", alias="OUTPUT_DIR")
    thumb_dir: str = Field(default="thumbs", alias="THUMB_DIR")

    max_upload_mb: int = Field(default=200, alias="MAX_UPLOAD_MB")
    default_confidence: float = Field(default=0.25, alias="DEFAULT_CONFIDENCE")
    video_codec: str = Field(default="mp4v", alias="VIDEO_CODEC")

    # FE/BE connection
    backend_base_url: str = Field(default="http://localhost:8000", alias="BACKEND_BASE_URL")
    cors_origins: str = Field(
        default="http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000,http://127.0.0.1:3000",
        alias="CORS_ORIGINS",
    )

    @property
    def upload_root(self) -> Path:
        return Path(self.upload_dir)

    @property
    def input_root(self) -> Path:
        return self.upload_root / self.input_dir

    @property
    def output_root(self) -> Path:
        return self.upload_root / self.output_dir

    @property
    def thumb_root(self) -> Path:
        return self.upload_root / self.thumb_dir

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()