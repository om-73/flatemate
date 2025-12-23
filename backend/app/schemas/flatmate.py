from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class FlatmateCreate(BaseModel):
    gender: str
    budget: float
    profession: str
    lifestyle_tags: Optional[List[str]] = []
    city: str
    area: Optional[str] = None
    description: Optional[str] = None
    pets: Optional[bool] = False
    smoking: Optional[bool] = False
    food_preference: Optional[str] = "both"

class FlatmateUpdate(BaseModel):
    gender: Optional[str] = None
    budget: Optional[float] = None
    profession: Optional[str] = None
    lifestyle_tags: Optional[List[str]] = None
    city: Optional[str] = None
    area: Optional[str] = None
    description: Optional[str] = None
    pets: Optional[bool] = None
    smoking: Optional[bool] = None
    food_preference: Optional[str] = None

class FlatmateResponse(BaseModel):
    id: int
    user_id: int
    gender: str
    budget: float
    profession: str
    lifestyle_tags: List[str]
    city: str
    area: Optional[str]
    description: Optional[str]
    pets: bool
    smoking: bool
    food_preference: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class FlatmateMatchResponse(BaseModel):
    id: int
    user_id: int
    gender: str
    budget: float
    profession: str
    lifestyle_tags: List[str]
    city: str
    area: Optional[str]
    description: Optional[str]
    pets: bool
    smoking: bool
    food_preference: str
    created_at: datetime
    match_percentage: float
    match_level: str
    
    class Config:
        from_attributes = True
