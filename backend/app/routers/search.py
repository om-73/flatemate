from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.flat import Flat
from app.models.flatmate import Flatmate
from app.models.user import User
from app.schemas.flat import FlatResponse
from app.schemas.flatmate import FlatmateResponse

router = APIRouter(prefix="/search", tags=["Search"])

@router.get("/flats", response_model=List[FlatResponse])
def search_flats(
    # Location filters
    location: Optional[str] = Query(None, description="Filter by location (full address)"),
    city: Optional[str] = Query(None, description="Filter by city"),
    area: Optional[str] = Query(None, description="Filter by area/locality"),
    
    # Budget filters
    rent_min: Optional[float] = Query(None, description="Minimum rent"),
    rent_max: Optional[float] = Query(None, description="Maximum rent"),
    
    # Property filters
    bhk: Optional[int] = Query(None, description="Number of bedrooms"),
    sharing_type: Optional[str] = Query(None, description="Filter by sharing type"),
    furnished_status: Optional[str] = Query(None, description="Furnished status"),
    
    # Gender filter
    gender_preference: Optional[str] = Query(None, description="Gender preference"),
    
    # Food/Lifestyle filters
    food_preference: Optional[str] = Query(None, description="Food preference"),
    smoking_allowed: Optional[bool] = Query(None, description="Smoking allowed"),
    alcohol_allowed: Optional[bool] = Query(None, description="Alcohol allowed"),
    pets_allowed: Optional[bool] = Query(None, description="Pets allowed"),
    
    # Profession filter
    profession: Optional[str] = Query(None, description="Preferred profession"),
    
    # Amenities filter (comma-separated)
    amenities: Optional[str] = Query(None, description="Required amenities (comma-separated)"),
    
    # Occupancy filter
    max_occupants: Optional[int] = Query(None, description="Maximum occupants"),
    
    # Other filters
    availability: Optional[bool] = Query(None, description="Filter by availability"),
    verified: Optional[bool] = Query(None, description="Filter by verified users only"),
    
    # Pagination
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(10, ge=1, le=100, description="Number of records to return"),
    
    db: Session = Depends(get_db)
):
    """Search flats with comprehensive filters and pagination"""
    query = db.query(Flat)
    
    # Join with User if verified filter is needed
    if verified is not None:
        query = query.join(User)
    
    # Location filters
    if location:
        query = query.filter(Flat.location.ilike(f"%{location}%"))
    if city:
        query = query.filter(Flat.city.ilike(f"%{city}%"))
    if area:
        query = query.filter(Flat.area.ilike(f"%{area}%"))
    
    # Budget filters
    if rent_min is not None:
        query = query.filter(Flat.rent >= rent_min)
    if rent_max is not None:
        query = query.filter(Flat.rent <= rent_max)
    
    # Property filters
    if bhk is not None:
        query = query.filter(Flat.bhk == bhk)
    if sharing_type:
        query = query.filter(Flat.sharing_type.ilike(f"%{sharing_type}%"))
    if furnished_status:
        query = query.filter(Flat.furnished_status == furnished_status)
    
    # Gender filter
    if gender_preference:
        query = query.filter(
            (Flat.gender_preference == gender_preference) | 
            (Flat.gender_preference == "any")
        )
    
    # Food/Lifestyle filters
    if food_preference:
        query = query.filter(
            (Flat.food_preference == food_preference) | 
            (Flat.food_preference == "any")
        )
    if smoking_allowed is not None:
        query = query.filter(Flat.smoking_allowed == smoking_allowed)
    if alcohol_allowed is not None:
        query = query.filter(Flat.alcohol_allowed == alcohol_allowed)
    if pets_allowed is not None:
        query = query.filter(Flat.pets_allowed == pets_allowed)
    
    # Profession filter
    if profession:
        query = query.filter(Flat.preferred_profession.contains([profession]))
    
    # Amenities filter
    if amenities:
        amenity_list = [a.strip() for a in amenities.split(',')]
        for amenity in amenity_list:
            query = query.filter(Flat.amenities.contains([amenity]))
    
    # Occupancy filter
    if max_occupants is not None:
        query = query.filter(Flat.max_occupants >= max_occupants)
    
    # Other filters
    if availability is not None:
        query = query.filter(Flat.availability == availability)
    if verified:
        query = query.filter(User.verification_status == "verified")
    
    # Sort by latest and apply pagination
    flats = query.order_by(Flat.created_at.desc()).offset(skip).limit(limit).all()
    
    return flats

@router.get("/flatmates", response_model=List[FlatmateResponse])
def search_flatmates(
    city: Optional[str] = Query(None, description="Filter by city"),
    area: Optional[str] = Query(None, description="Filter by area/locality"),
    budget: Optional[float] = Query(None, description="Maximum budget"),
    gender: Optional[str] = Query(None, description="Filter by gender"),
    profession: Optional[str] = Query(None, description="Filter by profession"),
    pets: Optional[bool] = Query(None, description="Filter by pet-friendly"),
    smoking: Optional[bool] = Query(None, description="Filter by smoking"),
    food_preference: Optional[str] = Query(None, description="Filter by food preference (veg/non-veg/both)"),
    verified: Optional[bool] = Query(None, description="Filter by verified users only"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(10, ge=1, le=100, description="Number of records to return"),
    db: Session = Depends(get_db)
):
    """Search flatmate profiles with filters and pagination"""
    query = db.query(Flatmate)
    
    # Join with User if verified filter is needed
    if verified is not None:
        query = query.join(User)
    
    # Apply filters
    if city:
        query = query.filter(Flatmate.city.ilike(f"%{city}%"))
    
    if area:
        query = query.filter(Flatmate.area.ilike(f"%{area}%"))
    
    if budget:
        query = query.filter(Flatmate.budget <= budget)
    
    if gender:
        query = query.filter(Flatmate.gender.ilike(f"%{gender}%"))
    
    if profession:
        query = query.filter(Flatmate.profession.ilike(f"%{profession}%"))
    
    if pets is not None:
        query = query.filter(Flatmate.pets == pets)
    
    if smoking is not None:
        query = query.filter(Flatmate.smoking == smoking)
    
    if food_preference:
        query = query.filter(Flatmate.food_preference.ilike(f"%{food_preference}%"))
    
    if verified:
        query = query.filter(User.verification_status == "verified")
    
    # Sort by latest and apply pagination
    flatmates = query.order_by(Flatmate.created_at.desc()).offset(skip).limit(limit).all()
    
    return flatmates


@router.get("/flatmates/matched", response_model=List[dict])
def get_matched_flatmates(
    # User preferences for matching
    city: Optional[str] = Query(None, description="Preferred city"),
    area: Optional[str] = Query(None, description="Preferred area"),
    budget: Optional[float] = Query(None, description="Your budget"),
    gender: Optional[str] = Query(None, description="Your gender preference"),
    profession: Optional[str] = Query(None, description="Your profession"),
    food_preference: Optional[str] = Query(None, description="Your food preference"),
    pets: Optional[bool] = Query(None, description="Pet friendly"),
    smoking: Optional[bool] = Query(None, description="Smoker"),
    lifestyle_tags: Optional[str] = Query(None, description="Lifestyle tags (comma-separated)"),
    
    # Filters
    min_match: Optional[float] = Query(60, description="Minimum match percentage"),
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    
    db: Session = Depends(get_db)
):
    """Get flatmates sorted by match percentage based on user preferences"""
    from app.utils.matching import calculate_match_percentage, get_match_level
    
    # Build user preferences dict
    user_preferences = {}
    if city:
        user_preferences['city'] = city
    if area:
        user_preferences['area'] = area
    if budget:
        user_preferences['budget'] = budget
    if gender:
        user_preferences['gender'] = gender
    if profession:
        user_preferences['profession'] = profession
    if food_preference:
        user_preferences['food_preference'] = food_preference
    if pets is not None:
        user_preferences['pets'] = pets
    if smoking is not None:
        user_preferences['smoking'] = smoking
    if lifestyle_tags:
        user_preferences['lifestyle_tags'] = [tag.strip() for tag in lifestyle_tags.split(',')]
    
    # Get all flatmates
    query = db.query(Flatmate)
    
    # Apply basic city filter if provided
    if city:
        query = query.filter(Flatmate.city.ilike(f"%{city}%"))
    
    flatmates = query.all()
    
    # Calculate match percentage for each flatmate
    matched_flatmates = []
    for flatmate in flatmates:
        flatmate_profile = {
            'city': flatmate.city,
            'area': flatmate.area,
            'budget': flatmate.budget,
            'gender': flatmate.gender,
            'profession': flatmate.profession,
            'food_preference': flatmate.food_preference,
            'pets': flatmate.pets,
            'smoking': flatmate.smoking,
            'lifestyle_tags': flatmate.lifestyle_tags
        }
        
        match_percentage = calculate_match_percentage(user_preferences, flatmate_profile)
        
        # Only include if meets minimum match threshold
        if match_percentage >= min_match:
            matched_flatmates.append({
                'id': flatmate.id,
                'user_id': flatmate.user_id,
                'gender': flatmate.gender,
                'budget': flatmate.budget,
                'profession': flatmate.profession,
                'lifestyle_tags': flatmate.lifestyle_tags,
                'city': flatmate.city,
                'area': flatmate.area,
                'description': flatmate.description,
                'pets': flatmate.pets,
                'smoking': flatmate.smoking,
                'food_preference': flatmate.food_preference,
                'created_at': flatmate.created_at,
                'match_percentage': match_percentage,
                'match_level': get_match_level(match_percentage)
            })
    
    # Sort by match percentage (highest first)
    matched_flatmates.sort(key=lambda x: x['match_percentage'], reverse=True)
    
    # Apply pagination
    return matched_flatmates[skip:skip + limit]
