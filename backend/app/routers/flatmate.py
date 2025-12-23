from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.flatmate import Flatmate
from app.models.user import User
from app.schemas.flatmate import FlatmateCreate, FlatmateUpdate, FlatmateResponse
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/flatmate", tags=["Flatmates"])

@router.post("/create", response_model=FlatmateResponse, status_code=status.HTTP_201_CREATED)
def create_flatmate(
    flatmate: FlatmateCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new flatmate profile (protected)"""
    db_flatmate = Flatmate(
        user_id=current_user.id,
        gender=flatmate.gender,
        budget=flatmate.budget,
        profession=flatmate.profession,
        lifestyle_tags=flatmate.lifestyle_tags or [],
        city=flatmate.city,
        area=flatmate.area,
        description=flatmate.description,
        pets=flatmate.pets,
        smoking=flatmate.smoking,
        food_preference=flatmate.food_preference
    )
    db.add(db_flatmate)
    db.commit()
    db.refresh(db_flatmate)
    
    return db_flatmate

@router.get("/all", response_model=List[FlatmateResponse])
def get_all_flatmates(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    """Get all flatmate profiles with pagination"""
    flatmates = db.query(Flatmate).order_by(Flatmate.created_at.desc()).offset(skip).limit(limit).all()
    return flatmates

@router.get("/{flatmate_id}", response_model=FlatmateResponse)
def get_flatmate(flatmate_id: int, db: Session = Depends(get_db)):
    """Get a specific flatmate profile by ID"""
    flatmate = db.query(Flatmate).filter(Flatmate.id == flatmate_id).first()
    if not flatmate:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Flatmate profile not found"
        )
    return flatmate

@router.put("/{flatmate_id}", response_model=FlatmateResponse)
def update_flatmate(
    flatmate_id: int,
    flatmate_update: FlatmateUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a flatmate profile (protected, owner only)"""
    flatmate = db.query(Flatmate).filter(Flatmate.id == flatmate_id).first()
    if not flatmate:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Flatmate profile not found"
        )
    
    # Check if current user is the owner
    if flatmate.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this profile"
        )
    
    # Update fields
    update_data = flatmate_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(flatmate, field, value)
    
    db.commit()
    db.refresh(flatmate)
    
    return flatmate

@router.delete("/{flatmate_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_flatmate(
    flatmate_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a flatmate profile (protected, owner only)"""
    flatmate = db.query(Flatmate).filter(Flatmate.id == flatmate_id).first()
    if not flatmate:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Flatmate profile not found"
        )
    
    # Check if current user is the owner
    if flatmate.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this profile"
        )
    
    db.delete(flatmate)
    db.commit()
    
    return None

@router.get("/verified", response_model=List[FlatmateResponse])
def get_verified_flatmates(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    """Get flatmate profiles from verified users only"""
    flatmates = db.query(Flatmate).join(User).filter(
        User.verification_status == "verified"
    ).order_by(Flatmate.created_at.desc()).offset(skip).limit(limit).all()
    return flatmates

