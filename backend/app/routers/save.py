from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from typing import List
from app.database import get_db
from app.models.user import User
from app.models.saved_flat import SavedFlat
from app.models.flat import Flat
from app.schemas.saved_flat import SavedFlatResponse
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/save", tags=["Saved Flats"])

@router.post("/flat/{flat_id}", status_code=status.HTTP_201_CREATED)
def save_flat(
    flat_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Save a flat for later (protected)"""
    # Check if flat exists
    flat = db.query(Flat).filter(Flat.id == flat_id).first()
    if not flat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Flat not found"
        )
    
    # Check if already saved
    existing_save = db.query(SavedFlat).filter(
        SavedFlat.user_id == current_user.id,
        SavedFlat.flat_id == flat_id
    ).first()
    
    if existing_save:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Flat already saved"
        )
    
    # Create saved flat
    saved_flat = SavedFlat(
        user_id=current_user.id,
        flat_id=flat_id
    )
    
    try:
        db.add(saved_flat)
        db.commit()
        db.refresh(saved_flat)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Flat already saved"
        )
    
    return {
        "message": "Flat saved successfully",
        "flat_id": flat_id
    }

@router.delete("/flat/{flat_id}", status_code=status.HTTP_200_OK)
def remove_saved_flat(
    flat_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Remove a saved flat (protected)"""
    saved_flat = db.query(SavedFlat).filter(
        SavedFlat.user_id == current_user.id,
        SavedFlat.flat_id == flat_id
    ).first()
    
    if not saved_flat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Saved flat not found"
        )
    
    db.delete(saved_flat)
    db.commit()
    
    return {
        "message": "Saved flat removed successfully",
        "flat_id": flat_id
    }

@router.get("/flats", response_model=List[SavedFlatResponse])
def get_saved_flats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all saved flats for current user (protected)"""
    saved_flats = db.query(SavedFlat).filter(
        SavedFlat.user_id == current_user.id
    ).order_by(SavedFlat.created_at.desc()).all()
    
    # Manually load flat details for each saved flat
    result = []
    for saved_flat in saved_flats:
        flat = db.query(Flat).filter(Flat.id == saved_flat.flat_id).first()
        result.append({
            "id": saved_flat.id,
            "user_id": saved_flat.user_id,
            "flat_id": saved_flat.flat_id,
            "created_at": saved_flat.created_at,
            "flat": flat
        })
    
    return result
