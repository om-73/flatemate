from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional

class ReviewCreate(BaseModel):
    rating: int = Field(..., ge=1, le=5, description="Rating from 1 to 5")
    comment: Optional[str] = None

class ReviewResponse(BaseModel):
    id: int
    reviewer_id: int
    rating: int
    comment: Optional[str]
    created_at: datetime
    reviewed_user_id: Optional[int] = None
    reviewed_flat_id: Optional[int] = None
    
    class Config:
        from_attributes = True
