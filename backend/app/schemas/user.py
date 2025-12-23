from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    phone: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    phone: Optional[str]
    created_at: datetime
    verification_status: str
    is_admin: bool
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class VerificationUpload(BaseModel):
    document_url: str  # URL or path to the uploaded document

class VerificationStatus(BaseModel):
    verification_status: str
    verification_document: Optional[str]
    
    class Config:
        from_attributes = True

class VerificationAction(BaseModel):
    user_id: int

