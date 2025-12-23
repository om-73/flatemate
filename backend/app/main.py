from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import init_db
from app.routers import auth, flat, flatmate, search, verification, save, review

# Import models to ensure they're registered with SQLAlchemy
from app.models import user, flat as flat_model, flatmate as flatmate_model, saved_flat, review as review_model

# Create FastAPI app
app = FastAPI(
    title="FlatMate Finder API",
    description="Backend API for FlatMate Finder application",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS - Allow all origins for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(flat.router)
app.include_router(flatmate.router)
app.include_router(search.router)
app.include_router(verification.router)
app.include_router(save.router)
app.include_router(review.router)

# Initialize database on startup
@app.on_event("startup")
def on_startup():
    init_db()

# Root endpoint
@app.get("/", tags=["Root"])
def read_root():
    return {
        "message": "Welcome to FlatMate Finder API",
        "docs": "/docs",
        "version": "1.0.0"
    }

# Health check endpoint
@app.get("/health", tags=["Health"])
def health_check():
    return {"status": "healthy"}
