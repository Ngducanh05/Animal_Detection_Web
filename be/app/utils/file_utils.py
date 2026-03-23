import shutil
import uuid
from pathlib import Path
from fastapi import UploadFile
from app.core.config import settings


ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}
ALLOWED_VIDEO_EXTENSIONS = {".mp4", ".avi", ".mov", ".mkv", ".webm"}


def ensure_directories() -> None:
    settings.upload_root.mkdir(parents=True, exist_ok=True)
    settings.input_root.mkdir(parents=True, exist_ok=True)
    settings.output_root.mkdir(parents=True, exist_ok=True)
    settings.thumb_root.mkdir(parents=True, exist_ok=True)


def get_extension(filename: str) -> str:
    return Path(filename).suffix.lower()


def validate_extension(filename: str, allowed_extensions: set[str]) -> None:
    ext = get_extension(filename)
    if ext not in allowed_extensions:
        raise ValueError(f"Unsupported file extension: {ext}")


def save_upload_file(upload_file: UploadFile, subdir: Path) -> tuple[str, Path]:
    ext = get_extension(upload_file.filename or "file.bin")
    random_name = f"{uuid.uuid4().hex}{ext}"
    target_path = subdir / random_name

    with target_path.open("wb") as buffer:
        shutil.copyfileobj(upload_file.file, buffer)

    return random_name, target_path


def safe_rel_path(path: Path) -> str:
    return path.as_posix()


def build_public_url(path: Path) -> str:
    return f"/{path.as_posix()}"