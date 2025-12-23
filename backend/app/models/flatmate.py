from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, JSON, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class Flatmate(Base):
    __tablename__ = "flatmates"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    gender = Column(String, nullable=False)
    budget = Column(Float, nullable=False, index=True)
    profession = Column(String, nullable=False)
    lifestyle_tags = Column(JSON, default=list)  # Array of tags like ["non-smoker", "pet-friendly"]
    city = Column(String, nullable=False, index=True)
    area = Column(String, nullable=True, index=True)  # Area/locality
    description = Column(String, nullable=True)
    
    # Additional filter fields
    pets = Column(Boolean, default=False, nullable=False)  # True = pet-friendly
    smoking = Column(Boolean, default=False, nullable=False)  # True = smoker
    food_preference = Column(String, default="both", nullable=False)  # "veg", "non-veg", "both"
    
    created_at = Column(DateTime, default=datetime.utcnow, index=True)
    
    # Relationships
    owner = relationship("User", back_populates="flatmates")


