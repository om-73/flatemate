from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.user import User
from app.models.flat import Flat
from app.models.review import Review
from app.schemas.review import ReviewCreate, ReviewResponse
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/review", tags=["Reviews"])

@router.post("/flat/{flat_id}", response_model=ReviewResponse, status_code=status.HTTP_201_CREATED)
def create_flat_review(
    flat_id: int,
    review: ReviewCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a review for a flat (protected)"""
    # Check if flat exists
    flat = db.query(Flat).filter(Flat.id == flat_id).first()
    if not flat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Flat not found"
        )
    
    # Create review
    db_review = Review(
        reviewer_id=current_user.id,
        reviewed_flat_id=flat_id,
        rating=review.rating,
        comment=review.comment
    )
    
    db.add(db_review)
    db.commit()
    db.refresh(db_review)
    
    return db_review

@router.get("/flat/{flat_id}", response_model=List[ReviewResponse])
def get_flat_reviews(flat_id: int, db: Session = Depends(get_db)):
    """Get all reviews for a flat"""
    # Check if flat exists
    flat = db.query(Flat).filter(Flat.id == flat_id).first()
    if not flat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Flat not found"
        )
    
    reviews = db.query(Review).filter(
        Review.reviewed_flat_id == flat_id
    ).order_by(Review.created_at.desc()).all()
    
    return reviews

@router.post("/user/{user_id}", response_model=ReviewResponse, status_code=status.HTTP_201_CREATED)
def create_user_review(
    user_id: int,
    review: ReviewCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a review for a user (protected)"""
    # Check if user exists
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Prevent self-review
    if user_id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot review yourself"
        )
    
    # Create review
    db_review = Review(
        reviewer_id=current_user.id,
        reviewed_user_id=user_id,
        rating=review.rating,
        comment=review.comment
    )
    
    db.add(db_review)
    db.commit()
    db.refresh(db_review)
    
    return db_review

@router.get("/user/{user_id}", response_model=List[ReviewResponse])
def get_user_reviews(user_id: int, db: Session = Depends(get_db)):
    """Get all reviews for a user"""
    # Check if user exists
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    reviews = db.query(Review).filter(
        Review.reviewed_user_id == user_id
    ).order_by(Review.created_at.desc()).all()
    
    return reviews
