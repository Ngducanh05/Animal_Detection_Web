from pydantic import BaseModel, Field


class MessageResponse(BaseModel):
    message: str = Field(..., examples=["Operation completed successfully"])


class ErrorResponse(BaseModel):
    detail: str = Field(..., examples=["Image prediction failed"])