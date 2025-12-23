from sqlalchemy import Column, Integer, String, DateTime, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    phone = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Verification fields
    verification_status = Column(String, default="unverified", nullable=False)  # "verified", "pending", "unverified"
    verification_document = Column(String, nullable=True)  # URL/path to uploaded document
    is_admin = Column(Boolean, default=False, nullable=False)
    
    # Relationships
    flats = relationship("Flat", back_populates="owner", cascade="all, delete-orphan")
    flatmates = relationship("Flatmate", back_populates="owner", cascade="all, delete-orphan")
    saved_flats = relationship("SavedFlat", back_populates="user", cascade="all, delete-orphan")
    reviews_given = relationship("Review", foreign_keys="Review.reviewer_id", back_populates="reviewer", cascade="all, delete-orphan")
    reviews_received = relationship("Review", foreign_keys="Review.reviewed_user_id", back_populates="reviewed_user")
