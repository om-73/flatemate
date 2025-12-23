# 🚀 Production Deployment Guide

## Overview
This guide will help you deploy your Flatmate Finder app to production with PostgreSQL database.

---

## 📊 **Database: SQLite → PostgreSQL**

### **Why PostgreSQL for Production?**
- ✅ Handles multiple concurrent users
- ✅ Better performance for large datasets
- ✅ Cloud-hosted (accessible from anywhere)
- ✅ Built-in backup and recovery
- ✅ Industry standard for production apps

---

## 🎯 **Recommended Deployment Stack**

### **Option 1: Render.com (Recommended - Free Tier Available)**

**Backend (FastAPI):**
- Platform: Render.com
- Service: Web Service
- Database: Render PostgreSQL (Free tier: 90 days)

**Frontend (React):**
- Platform: Vercel or Netlify
- Build: `npm run build`
- Deploy: Automatic from GitHub

**Database:**
- Platform: Render PostgreSQL or Supabase
- Free tier available
- Automatic backups

---

## 📝 **Step-by-Step Deployment**

### **STEP 1: Prepare Backend for PostgreSQL**

#### 1.1 Install PostgreSQL Driver
```bash
cd backend
pip install psycopg2-binary
pip freeze > requirements.txt
```

#### 1.2 Update `.env` for Production
Create `.env.production`:
```env
# Production Database (You'll get this from Render/Supabase)
DATABASE_URL=postgresql://user:password@host:5432/database_name

# JWT Configuration (Generate new secret for production!)
SECRET_KEY=your-super-secret-key-here-generate-new-one
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# CORS Configuration (Add your production domain)
ALLOWED_ORIGINS=https://yourapp.com,https://www.yourapp.com
```

#### 1.3 Update `main.py` CORS for Production
```python
# In backend/app/main.py
origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # Use environment variable
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

### **STEP 2: Deploy Database**

#### **Option A: Render PostgreSQL (Recommended)**

1. Go to https://render.com
2. Sign up / Login
3. Click "New" → "PostgreSQL"
4. Fill in:
   - Name: `flatmate-finder-db`
   - Database: `flatmate_finder`
   - User: `flatmate_user`
   - Region: Choose closest to your users
5. Click "Create Database"
6. Copy the "External Database URL" (starts with `postgresql://`)

#### **Option B: Supabase (Alternative)**

1. Go to https://supabase.com
2. Create new project
3. Get connection string from Settings → Database
4. Use the "Connection Pooling" URL for better performance

---

### **STEP 3: Deploy Backend (FastAPI)**

#### **Using Render.com:**

1. **Push code to GitHub** (if not already)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/flatmate-finder.git
   git push -u origin main
   ```

2. **Create Web Service on Render:**
   - Go to Render Dashboard
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Fill in:
     - Name: `flatmate-finder-api`
     - Root Directory: `backend`
     - Environment: `Python 3`
     - Build Command: `pip install -r requirements.txt`
     - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

3. **Add Environment Variables:**
   - Click "Environment" tab
   - Add:
     - `DATABASE_URL`: (paste from Step 2)
     - `SECRET_KEY`: (generate new one)
     - `ALLOWED_ORIGINS`: `https://yourfrontend.vercel.app`

4. **Deploy!**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Your API will be at: `https://flatmate-finder-api.onrender.com`

---

### **STEP 4: Deploy Frontend (React)**

#### **Using Vercel (Recommended):**

1. **Update API URL in Frontend:**
   ```typescript
   // src/lib/api.ts
   const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
   ```

2. **Create `.env.production`:**
   ```env
   VITE_API_URL=https://flatmate-finder-api.onrender.com
   ```

3. **Deploy to Vercel:**
   ```bash
   npm install -g vercel
   vercel login
   vercel --prod
   ```
   
   Or use Vercel Dashboard:
   - Go to https://vercel.com
   - Import your GitHub repository
   - Add environment variable: `VITE_API_URL`
   - Deploy!

4. **Your app will be live at:**
   - `https://flatmate-finder.vercel.app`

---

## 🔍 **How to Manage Production Database**

### **Method 1: pgAdmin (GUI - Best for Beginners)**

1. **Download pgAdmin:** https://www.pgadmin.org/download/
2. **Install and open**
3. **Add Server:**
   - Right-click "Servers" → "Register" → "Server"
   - General tab: Name = "Flatmate Finder Production"
   - Connection tab:
     - Host: (from DATABASE_URL)
     - Port: 5432
     - Database: flatmate_finder
     - Username: (from DATABASE_URL)
     - Password: (from DATABASE_URL)
4. **Browse data:**
   - Expand server → Databases → flatmate_finder → Schemas → public → Tables
   - Right-click table → View/Edit Data

### **Method 2: Render Dashboard (Quick View)**

1. Go to Render Dashboard
2. Click your PostgreSQL database
3. Click "Connect" → "External Connection"
4. Use provided connection string with any PostgreSQL client

### **Method 3: Command Line (psql)**

```bash
# Connect to production database
psql "postgresql://user:password@host:5432/database_name"

# Inside psql:
\dt                    # List all tables
SELECT * FROM users;   # View users
SELECT * FROM flats;   # View flats
\q                     # Quit
```

### **Method 4: Supabase Dashboard (if using Supabase)**

1. Go to Supabase Dashboard
2. Click "Table Editor"
3. Browse all tables visually
4. Can edit data directly!

### **Method 5: Create Admin Panel (Advanced)**

Add admin routes to your FastAPI backend:

```python
# backend/app/routers/admin.py
@router.get("/admin/users")
async def get_all_users(
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    users = db.query(User).all()
    return users

@router.get("/admin/flats")
async def get_all_flats(
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    flats = db.query(Flat).all()
    return flats
```

Then create a simple admin dashboard in React to view this data.

---

## 📊 **Database Backup & Monitoring**

### **Automatic Backups (Render):**
- Render PostgreSQL automatically backs up daily
- Free tier: 7 days retention
- Paid tier: 30 days retention

### **Manual Backup:**
```bash
# Backup production database
pg_dump "postgresql://user:password@host:5432/database" > backup.sql

# Restore from backup
psql "postgresql://user:password@host:5432/database" < backup.sql
```

### **Monitoring:**
1. **Render Dashboard:**
   - Shows database size, connections, queries
   
2. **Supabase Dashboard:**
   - Real-time database stats
   - Query performance
   - Table sizes

---

## 🔐 **Security Best Practices**

1. **Never commit `.env` files to GitHub**
   ```bash
   # Add to .gitignore
   .env
   .env.production
   *.db
   ```

2. **Use strong SECRET_KEY:**
   ```python
   # Generate new secret key
   import secrets
   print(secrets.token_hex(32))
   ```

3. **Enable HTTPS only:**
   - Render and Vercel provide free SSL
   - Force HTTPS in production

4. **Limit CORS origins:**
   - Only allow your production domain
   - Don't use `allow_origins=["*"]` in production

---

## 📱 **Custom Domain Setup**

### **Add Custom Domain (e.g., flatmatefinder.com):**

1. **Buy domain** (Namecheap, GoDaddy, etc.)

2. **Frontend (Vercel):**
   - Vercel Dashboard → Settings → Domains
   - Add: `flatmatefinder.com` and `www.flatmatefinder.com`
   - Update DNS records as shown

3. **Backend (Render):**
   - Render Dashboard → Settings → Custom Domain
   - Add: `api.flatmatefinder.com`
   - Update DNS records

4. **Update CORS:**
   ```env
   ALLOWED_ORIGINS=https://flatmatefinder.com,https://www.flatmatefinder.com
   ```

---

## 🎯 **Quick Deployment Checklist**

- [ ] Install PostgreSQL driver (`psycopg2-binary`)
- [ ] Create production database (Render/Supabase)
- [ ] Update `DATABASE_URL` in environment variables
- [ ] Generate new `SECRET_KEY` for production
- [ ] Update CORS origins to production domain
- [ ] Deploy backend to Render
- [ ] Update frontend API URL
- [ ] Deploy frontend to Vercel
- [ ] Test all features on production
- [ ] Set up database backups
- [ ] Configure custom domain (optional)
- [ ] Set up monitoring and alerts

---

## 🆘 **Troubleshooting**

### **Database Connection Error:**
```
Check DATABASE_URL format:
postgresql://username:password@host:port/database_name
```

### **CORS Error:**
```
Update ALLOWED_ORIGINS to include your frontend URL
```

### **Migration Issues:**
```bash
# Reset database (WARNING: Deletes all data!)
# In production, use Alembic for migrations instead
```

---

## 📚 **Useful Resources**

- **Render Docs:** https://render.com/docs
- **Vercel Docs:** https://vercel.com/docs
- **PostgreSQL Docs:** https://www.postgresql.org/docs/
- **FastAPI Deployment:** https://fastapi.tiangolo.com/deployment/
- **Supabase Docs:** https://supabase.com/docs

---

## 💡 **Cost Estimate**

**Free Tier (Good for MVP):**
- Render PostgreSQL: Free for 90 days
- Render Web Service: Free (with limitations)
- Vercel: Free (unlimited bandwidth)
- **Total: $0/month** (for first 90 days)

**Paid Tier (Production-ready):**
- Render PostgreSQL: $7/month
- Render Web Service: $7/month
- Vercel Pro: $20/month (optional)
- Custom Domain: $10-15/year
- **Total: ~$14-34/month**

---

## 🎉 **You're Ready!**

Your app will be:
- ✅ Live on the internet
- ✅ Using PostgreSQL database
- ✅ Accessible via custom domain
- ✅ Secure with HTTPS
- ✅ Scalable for thousands of users

Good luck with your deployment! 🚀
