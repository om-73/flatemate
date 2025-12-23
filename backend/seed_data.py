import os
import sys
from datetime import datetime, date

# Add the parent directory to sys.path to allow imports from app
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.database import SessionLocal, init_db
from app.models.user import User
from app.models.flat import Flat
from app.models.flatmate import Flatmate
from app.models.saved_flat import SavedFlat
from app.models.review import Review
from app.utils.auth import get_password_hash

def seed_data():
    db = SessionLocal()
    
    try:
        # Check if data already exists
        user_count = db.query(User).count()
        print(f"Current user count: {user_count}")
        # if user_count > 0:
        #     print("Values already exist in the database. Skipping seed.")
        #     return

        print("Seeding database...")
        
        # 1. Create Users
        users = [
            User(
                name="John Doe",
                email="john@example.com",
                password_hash=get_password_hash("password123"),
                phone="9876543210",
                verification_status="verified",
                is_admin=False
            ),
            User(
                name="Jane Smith",
                email="jane@example.com",
                password_hash=get_password_hash("password123"),
                phone="9876543211",
                verification_status="verified",
                is_admin=False
            ),
            User(
                name="Bob Wilson",
                email="bob@example.com",
                password_hash=get_password_hash("password123"),
                phone="9876543212",
                verification_status="unverified",
                is_admin=False
            )
        ]
        
        db.add_all(users)
        db.commit()
        
        # Refresh users to get IDs
        for user in users:
            db.refresh(user)
            
        print(f"Created {len(users)} users")
        
        # 2. Create Flats
        flats = [
            Flat(
                user_id=users[0].id,
                title="Spacious 2BHK in Koramangala",
                location="Koramangala 4th Block, Bangalore",
                city="Bangalore",
                area="Koramangala",
                rent=25000.0,
                bhk=2,
                sharing_type="entire",
                description="Fully furnished flat with all amenities. Close to Sony Signal.",
                images=["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80", "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"],
                gender_preference="any",
                food_preference="any",
                smoking_allowed=False,
                pets_allowed=True,
                preferred_profession=["professional", "student"],
                amenities=["wifi", "ac", "parking", "tv", "washing_machine"],
                furnished_status="furnished",
                available_from=date.today()
            ),
            Flat(
                user_id=users[0].id,
                title="Single Room in Indiranagar",
                location="Indiranagar 100ft Road, Bangalore",
                city="Bangalore",
                area="Indiranagar",
                rent=15000.0,
                bhk=3,
                sharing_type="private",
                description="Single private room in a 3BHK shared flat. Great community.",
                images=["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"],
                gender_preference="male",
                food_preference="non-veg",
                smoking_allowed=True,
                pets_allowed=False,
                preferred_profession=["professional"],
                amenities=["wifi", "parking", "cleaning"],
                furnished_status="semi-furnished",
                available_from=date.today()
            ),
            Flat(
                user_id=users[1].id,
                title="Luxury Apartment in Whitefield",
                location="Whitefield Main Road, Bangalore",
                city="Bangalore",
                area="Whitefield",
                rent=35000.0,
                bhk=3,
                sharing_type="shared",
                description="Luxury apartment in a gated society with pool and gym.",
                images=["https://images.unsplash.com/photo-1502005229766-93976863d086?w=800&q=80"],
                gender_preference="female",
                food_preference="veg",
                smoking_allowed=False,
                pets_allowed=False,
                preferred_profession=["professional"],
                amenities=["wifi", "ac", "pool", "gym", "security"],
                furnished_status="furnished",
                available_from=date.today()
            )
        ]
        
        db.add_all(flats)
        db.commit()
        print(f"Created {len(flats)} flats")
        
        # 3. Create Flatmate Profiles
        profiles = [
            Flatmate(
                user_id=users[1].id,
                gender="female",
                budget=15000.0,
                profession="Software Engineer",
                lifestyle_tags=["early-riser", "yoga", "non-smoker"],
                city="Bangalore",
                area="Indiranagar",
                description="Looking for a flatmate in Indiranagar or Koramangala. I keep my space clean.",
                pets=False,
                smoking=False,
                food_preference="veg"
            ),
            Flatmate(
                user_id=users[2].id,
                gender="male",
                budget=10000.0,
                profession="Student",
                lifestyle_tags=["night-owl", "gamer", "pet-friendly"],
                city="Bangalore",
                area="HSR Layout",
                description="Student looking for a shared room in HSR. Chill vibes.",
                pets=True,
                smoking=True,
                food_preference="both"
            )
        ]
        
        db.add_all(profiles)
        db.commit()
        print(f"Created {len(profiles)} flatmate profiles")
        
        print("Database seeded successfully!")
        
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_data()
