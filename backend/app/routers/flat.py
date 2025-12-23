from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.flat import Flat
from app.models.user import User
from app.schemas.flat import FlatCreate, FlatUpdate, FlatResponse
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/flat", tags=["Flats"])

@router.post("/create", response_model=FlatResponse, status_code=status.HTTP_201_CREATED)
def create_flat(flat: FlatCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Create a new flat listing (protected)"""
    db_flat = Flat(
        user_id=current_user.id,
        title=flat.title,
        location=flat.location,
        city=flat.city,
        area=flat.area,
        rent=flat.rent,
        bhk=flat.bhk,
        sharing_type=flat.sharing_type,
        availability=flat.availability,
        description=flat.description,
        images=flat.images or [],
        # Filter fields
        gender_preference=flat.gender_preference,
        food_preference=flat.food_preference,
        smoking_allowed=flat.smoking_allowed,
        alcohol_allowed=flat.alcohol_allowed,
        pets_allowed=flat.pets_allowed,
        preferred_profession=flat.preferred_profession or [],
        amenities=flat.amenities or [],
        furnished_status=flat.furnished_status,
        max_occupants=flat.max_occupants,
        current_occupants=flat.current_occupants,
        available_from=flat.available_from
    )
    db.add(db_flat)
    db.commit()
    db.refresh(db_flat)
    
    return db_flat

@router.get("/all", response_model=List[FlatResponse])
def get_all_flats(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    """Get all flat listings with pagination"""
    flats = db.query(Flat).order_by(Flat.created_at.desc()).offset(skip).limit(limit).all()
    return flats

@router.get("/my-flats", response_model=List[FlatResponse])
def get_my_flats(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get all flats created by the current user (protected)"""
    flats = db.query(Flat).filter(Flat.user_id == current_user.id).order_by(Flat.created_at.desc()).all()
    return flats

@router.get("/verified", response_model=List[FlatResponse])
def get_verified_flats(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    """Get flat listings from verified users only"""
    flats = db.query(Flat).join(User).filter(
        User.verification_status == "verified"
    ).order_by(Flat.created_at.desc()).offset(skip).limit(limit).all()
    return flats

@router.get("/{flat_id}", response_model=FlatResponse)
def get_flat(flat_id: int, db: Session = Depends(get_db)):
    """Get a specific flat by ID"""
    flat = db.query(Flat).filter(Flat.id == flat_id).first()
    if not flat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Flat not found"
        )
    return flat

@router.put("/{flat_id}", response_model=FlatResponse)
def update_flat(
    flat_id: int,
    flat_update: FlatUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a flat listing (protected, owner only)"""
    flat = db.query(Flat).filter(Flat.id == flat_id).first()
    if not flat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Flat not found"
        )
    
    # Check if current user is the owner
    if flat.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this flat"
        )
    
    # Update fields
    update_data = flat_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(flat, field, value)
    
    db.commit()
    db.refresh(flat)
    
    return flat

@router.delete("/{flat_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_flat(
    flat_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a flat listing (protected, owner only)"""
    flat = db.query(Flat).filter(Flat.id == flat_id).first()
    if not flat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Flat not found"
        )
    
    # Check if current user is the owner
    if flat.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this flat"
        )
    
    db.delete(flat)
    db.commit()
    
    return None

