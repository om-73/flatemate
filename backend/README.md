# FlatMate Finder Backend API

A FastAPI backend with PostgreSQL for the FlatMate Finder application.

## Features

- ✅ User Authentication (JWT)
- ✅ Flat Listing CRUD
- ✅ Flatmate Profile CRUD
- ✅ Search & Filters
- ✅ Password Hashing (bcrypt)
- ✅ CORS Enabled
- ✅ Auto-generated Swagger Documentation

## Tech Stack

- **FastAPI** - Modern Python web framework
- **PostgreSQL** - Database
- **SQLAlchemy** - ORM
- **Pydantic** - Data validation
- **JWT** - Authentication
- **bcrypt** - Password hashing

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/flatmate_finder
SECRET_KEY=your-super-secret-key-change-this
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

### 3. Create PostgreSQL Database

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE flatmate_finder;

# Exit
\q
```

### 4. Run the Server

```bash
uvicorn app.main:app --reload
```

The API will be available at: `http://localhost:8000`

## API Documentation

Once the server is running, visit:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### Authentication

- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login and get JWT token
- `GET /auth/me` - Get current user (protected)

### Flat Listings

- `POST /flat/create` - Create flat listing (protected)
- `GET /flat/all` - Get all flats
- `GET /flat/{id}` - Get specific flat
- `PUT /flat/{id}` - Update flat (protected, owner only)
- `DELETE /flat/{id}` - Delete flat (protected, owner only)

### Flatmate Profiles

- `POST /flatmate/create` - Create profile (protected)
- `GET /flatmate/all` - Get all profiles
- `GET /flatmate/{id}` - Get specific profile
- `PUT /flatmate/{id}` - Update profile (protected, owner only)
- `DELETE /flatmate/{id}` - Delete profile (protected, owner only)

### Search

- `GET /search/flats?city=x&budget=y` - Search flats with filters
- `GET /search/flatmates?city=x&budget=y` - Search flatmates with filters

## Testing the API

### 1. Register a User

```bash
curl -X POST "http://localhost:8000/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "1234567890"
  }'
```

### 2. Login

```bash
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=john@example.com&password=password123"
```

### 3. Use the Token

Copy the `access_token` from the login response and use it in subsequent requests:

```bash
curl -X GET "http://localhost:8000/auth/me" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI app
│   ├── config.py            # Settings
│   ├── database.py          # Database config
│   ├── models/              # SQLAlchemy models
│   │   ├── user.py
│   │   ├── flat.py
│   │   └── flatmate.py
│   ├── schemas/             # Pydantic schemas
│   │   ├── user.py
│   │   ├── flat.py
│   │   └── flatmate.py
│   ├── routers/             # API routes
│   │   ├── auth.py
│   │   ├── flat.py
│   │   ├── flatmate.py
│   │   └── search.py
│   └── utils/               # Utilities
│       ├── auth.py          # JWT & password utils
│       └── dependencies.py  # Auth dependencies
├── requirements.txt
├── .env.example
└── README.md
```

## Database Schema

### Users Table
- id (Primary Key)
- name
- email (Unique)
- password_hash
- phone
- created_at

### Flats Table
- id (Primary Key)
- user_id (Foreign Key)
- title
- location
- rent
- sharing_type
- description
- images (JSON)
- created_at

### Flatmates Table
- id (Primary Key)
- user_id (Foreign Key)
- gender
- budget
- profession
- lifestyle_tags (JSON)
- city
- description
- created_at

## Security

- Passwords are hashed using bcrypt
- JWT tokens expire after 30 minutes (configurable)
- Protected routes require valid JWT token
- Users can only update/delete their own listings

## Development

To run in development mode with auto-reload:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Production Deployment

For production, use a production-grade server:

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

## Troubleshooting

### Database Connection Error

Make sure PostgreSQL is running and the DATABASE_URL in `.env` is correct.

### Import Errors

Make sure you're running commands from the `backend` directory and all dependencies are installed.

### CORS Issues

Update `ALLOWED_ORIGINS` in `.env` to include your frontend URL.
