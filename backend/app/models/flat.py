from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, JSON, Boolean, Date
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class Flat(Base):
    __tablename__ = "flats"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=True)
    location = Column(String, nullable=False, index=True)  # Full address
    city = Column(String, nullable=True, index=True)  # City name
    area = Column(String, nullable=True, index=True)  # Area/locality
    rent = Column(Float, nullable=False)
    bhk = Column(Integer, nullable=True)  # Number of bedrooms
    sharing_type = Column(String, nullable=False)  # "shared", "private", "entire"
    availability = Column(Boolean, default=True, nullable=False)
    description = Column(String, nullable=True)
    images = Column(JSON, default=list)  # Array of image URLs
    created_at = Column(DateTime, default=datetime.utcnow, index=True)
    
    # Gender preference
    gender_preference = Column(String, nullable=True, index=True)  # "male", "female", "any"
    
    # Food/Lifestyle preferences
    food_preference = Column(String, nullable=True, index=True)  # "veg", "non-veg", "any"
    smoking_allowed = Column(Boolean, default=False, index=True)
    alcohol_allowed = Column(Boolean, default=False, index=True)
    pets_allowed = Column(Boolean, default=False, index=True)
    
    # Profession preference
    preferred_profession = Column(JSON, default=list)  # ["student", "professional", "remote"]
    
    # Amenities
    amenities = Column(JSON, default=list)  # ["wifi", "ac", "parking", etc.]
    
    # Furnished status
    furnished_status = Column(String, nullable=True, index=True)  # "furnished", "semi-furnished", "unfurnished"
    
    # Occupancy
    max_occupants = Column(Integer, nullable=True)
    current_occupants = Column(Integer, default=0)
    
    # Availability date
    available_from = Column(Date, nullable=True)
    
    # Relationships
    owner = relationship("User", back_populates="flats")
    reviews = relationship("Review", foreign_keys="Review.reviewed_flat_id", back_populates="reviewed_flat")



