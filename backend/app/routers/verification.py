from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.schemas.user import VerificationUpload, VerificationStatus
from app.utils.dependencies import get_current_user, get_current_admin_user

router = APIRouter(prefix="/user/verify", tags=["Verification"])

@router.post("/upload", status_code=status.HTTP_200_OK)
def upload_verification_document(
    verification: VerificationUpload,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Upload verification document (protected)"""
    # Update user's verification document and set status to pending
    current_user.verification_document = verification.document_url
    current_user.verification_status = "pending"
    
    db.commit()
    db.refresh(current_user)
    
    return {
        "message": "Verification document uploaded successfully",
        "status": current_user.verification_status
    }

@router.get("/status", response_model=VerificationStatus)
def get_verification_status(current_user: User = Depends(get_current_user)):
    """Get current user's verification status (protected)"""
    return {
        "verification_status": current_user.verification_status,
        "verification_document": current_user.verification_document
    }

@router.post("/approve/{user_id}", status_code=status.HTTP_200_OK)
def approve_verification(
    user_id: int,
    admin_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Approve user verification (admin only)"""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    if user.verification_status != "pending":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"User verification status is '{user.verification_status}', not pending"
        )
    
    user.verification_status = "verified"
    db.commit()
    
    return {
        "message": f"User {user.email} verified successfully",
        "user_id": user_id,
        "status": "verified"
    }

@router.post("/deny/{user_id}", status_code=status.HTTP_200_OK)
def deny_verification(
    user_id: int,
    admin_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Deny user verification (admin only)"""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    if user.verification_status != "pending":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"User verification status is '{user.verification_status}', not pending"
        )
    
    user.verification_status = "unverified"
    user.verification_document = None  # Clear the document
    db.commit()
    
    return {
        "message": f"User {user.email} verification denied",
        "user_id": user_id,
        "status": "unverified"
    }
