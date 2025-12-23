from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from app.schemas.flat import FlatResponse

class SavedFlatResponse(BaseModel):
    id: int
    user_id: int
    flat_id: int
    created_at: datetime
    flat: Optional[FlatResponse] = None  # Include flat details
    
    class Config:
        from_attributes = True
