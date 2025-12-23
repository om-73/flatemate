from sqlalchemy import Column, Integer, ForeignKey, DateTime, UniqueConstraint
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class SavedFlat(Base):
    __tablename__ = "saved_flats"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    flat_id = Column(Integer, ForeignKey("flats.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Unique constraint to prevent duplicate saves
    __table_args__ = (UniqueConstraint('user_id', 'flat_id', name='unique_user_flat'),)
    
    # Relationships
    user = relationship("User", back_populates="saved_flats")
    flat = relationship("Flat")
