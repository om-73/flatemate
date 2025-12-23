from pydantic import BaseModel
from datetime import datetime, date
from typing import Optional, List

class FlatCreate(BaseModel):
    title: Optional[str] = None
    location: str
    city: Optional[str] = None
    area: Optional[str] = None
    rent: float
    bhk: Optional[int] = None
    sharing_type: str
    availability: Optional[bool] = True
    description: Optional[str] = None
    images: Optional[List[str]] = []
    
    # Filter fields
    gender_preference: Optional[str] = "any"
    food_preference: Optional[str] = "any"
    smoking_allowed: Optional[bool] = False
    alcohol_allowed: Optional[bool] = False
    pets_allowed: Optional[bool] = False
    preferred_profession: Optional[List[str]] = []
    amenities: Optional[List[str]] = []
    furnished_status: Optional[str] = None
    max_occupants: Optional[int] = None
    current_occupants: Optional[int] = 0
    available_from: Optional[date] = None

class FlatUpdate(BaseModel):
    title: Optional[str] = None
    location: Optional[str] = None
    city: Optional[str] = None
    area: Optional[str] = None
    rent: Optional[float] = None
    bhk: Optional[int] = None
    sharing_type: Optional[str] = None
    availability: Optional[bool] = None
    description: Optional[str] = None
    images: Optional[List[str]] = None
    
    # Filter fields
    gender_preference: Optional[str] = None
    food_preference: Optional[str] = None
    smoking_allowed: Optional[bool] = None
    alcohol_allowed: Optional[bool] = None
    pets_allowed: Optional[bool] = None
    preferred_profession: Optional[List[str]] = None
    amenities: Optional[List[str]] = None
    furnished_status: Optional[str] = None
    max_occupants: Optional[int] = None
    current_occupants: Optional[int] = None
    available_from: Optional[date] = None

class FlatResponse(BaseModel):
    id: int
    user_id: int
    title: Optional[str]
    location: str
    city: Optional[str]
    area: Optional[str]
    rent: float
    bhk: Optional[int]
    sharing_type: str
    availability: bool
    description: Optional[str]
    images: List[str]
    created_at: datetime
    
    # Filter fields
    gender_preference: Optional[str]
    food_preference: Optional[str]
    smoking_allowed: bool
    alcohol_allowed: bool
    pets_allowed: bool
    preferred_profession: List[str]
    amenities: List[str]
    furnished_status: Optional[str]
    max_occupants: Optional[int]
    current_occupants: int
    available_from: Optional[date]
    
    class Config:
        from_attributes = True



