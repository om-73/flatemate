# 🌐 Custom Domain Deployment Guide

## Overview
Deploy your Flatmate Finder app on your own custom domain (e.g., `flatmatefinder.com`)

---

## 🎯 **Recommended Setup with Custom Domain**

### **Architecture:**
```
Your Domain: flatmatefinder.com
├── Frontend: https://flatmatefinder.com (or www.flatmatefinder.com)
├── Backend API: https://api.flatmatefinder.com
└── Database: PostgreSQL (Render/Supabase)
```

---

## 📋 **Deployment Options**

### **Option 1: All on Render.com (Recommended - Easiest)**
- ✅ Frontend: Render Static Site
- ✅ Backend: Render Web Service
- ✅ Database: Render PostgreSQL
- ✅ Custom domain support included
- ✅ Free SSL certificate
- **Cost:** $7/month (after free trial)

### **Option 2: Frontend on Netlify, Backend on Render**
- ✅ Frontend: Netlify (better for React)
- ✅ Backend: Render Web Service
- ✅ Database: Render PostgreSQL
- ✅ Both support custom domains
- **Cost:** $7-14/month

### **Option 3: VPS (DigitalOcean/AWS/Linode)**
- ✅ Full control
- ✅ Host everything on one server
- ⚠️ Requires more technical knowledge
- **Cost:** $5-12/month

---

## 🚀 **OPTION 1: Deploy Everything on Render (Recommended)**

### **Step 1: Buy Your Domain**

1. **Buy domain from:**
   - Namecheap: https://www.namecheap.com
   - GoDaddy: https://www.godaddy.com
   - Google Domains: https://domains.google
   
2. **Recommended:** `flatmatefinder.com` or similar

**Cost:** $10-15/year

---

### **Step 2: Deploy Database**

1. Go to https://render.com
2. Sign up/Login
3. Click "New" → "PostgreSQL"
4. Settings:
   - Name: `flatmate-finder-db`
   - Database: `flatmate_finder`
   - Region: Choose closest to your users
5. Click "Create Database"
6. **Copy the "External Database URL"** - you'll need this!

---

### **Step 3: Deploy Backend API**

#### 3.1 Prepare Backend

Create `backend/requirements.txt` if not exists:
```bash
cd backend
pip freeze > requirements.txt
```

Make sure it includes:
```
fastapi
uvicorn[standard]
sqlalchemy
psycopg2-binary
python-jose[cryptography]
passlib[bcrypt]
python-multipart
```

#### 3.2 Create `render.yaml` (Optional - for easier deployment)

Create `render.yaml` in project root:
```yaml
services:
  # Backend API
  - type: web
    name: flatmate-finder-api
    env: python
    region: singapore  # or your preferred region
    buildCommand: "cd backend && pip install -r requirements.txt"
    startCommand: "cd backend && uvicorn app.main:app --host 0.0.0.0 --port $PORT"
    envVars:
      - key: DATABASE_URL
        fromDatabase:
          name: flatmate-finder-db
          property: connectionString
      - key: SECRET_KEY
        generateValue: true
      - key: ALLOWED_ORIGINS
        value: https://flatmatefinder.com,https://www.flatmatefinder.com

  # Frontend
  - type: web
    name: flatmate-finder-frontend
    env: static
    region: singapore
    buildCommand: npm install && npm run build
    staticPublishPath: ./dist
    routes:
      - type: rewrite
        source: /*
        destination: /index.html
```

#### 3.3 Deploy Backend Manually

1. **Push to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Ready for deployment"
   git remote add origin https://github.com/yourusername/flatmate-finder.git
   git push -u origin main
   ```

2. **Create Web Service on Render:**
   - Dashboard → "New" → "Web Service"
   - Connect GitHub repository
   - Settings:
     - Name: `flatmate-finder-api`
     - Root Directory: `backend`
     - Environment: `Python 3`
     - Build Command: `pip install -r requirements.txt`
     - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

3. **Add Environment Variables:**
   - `DATABASE_URL`: (from Step 2)
   - `SECRET_KEY`: (generate with `openssl rand -hex 32`)
   - `ALLOWED_ORIGINS`: `https://flatmatefinder.com,https://www.flatmatefinder.com`

4. **Deploy!** Wait 5-10 minutes

5. **Your API URL:** `https://flatmate-finder-api.onrender.com`

---

### **Step 4: Deploy Frontend**

#### 4.1 Update Frontend API URL

Create `frontend/.env.production`:
```env
VITE_API_URL=https://api.flatmatefinder.com
```

Update `src/lib/api.ts`:
```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
```

#### 4.2 Build Frontend

```bash
cd /Users/rahultalepa/Downloads/flatmate-finder-main
npm run build
```

This creates a `dist` folder with your production build.

#### 4.3 Deploy to Render

1. **Create Static Site on Render:**
   - Dashboard → "New" → "Static Site"
   - Connect GitHub repository
   - Settings:
     - Name: `flatmate-finder`
     - Build Command: `npm install && npm run build`
     - Publish Directory: `dist`

2. **Add Environment Variable:**
   - `VITE_API_URL`: `https://api.flatmatefinder.com`

3. **Deploy!** Wait 5-10 minutes

4. **Your Frontend URL:** `https://flatmate-finder.onrender.com`

---

### **Step 5: Connect Your Custom Domain**

#### 5.1 Connect Backend Domain (api.flatmatefinder.com)

1. **In Render Dashboard:**
   - Go to your backend web service
   - Click "Settings" → "Custom Domain"
   - Add: `api.flatmatefinder.com`
   - Render will show DNS records to add

2. **In Your Domain Provider (Namecheap/GoDaddy):**
   - Go to DNS settings
   - Add CNAME record:
     - Type: `CNAME`
     - Host: `api`
     - Value: `flatmate-finder-api.onrender.com`
     - TTL: `Automatic` or `300`

3. **Wait 5-60 minutes** for DNS to propagate

4. **Verify:** Visit `https://api.flatmatefinder.com/docs`

#### 5.2 Connect Frontend Domain (flatmatefinder.com)

1. **In Render Dashboard:**
   - Go to your static site
   - Click "Settings" → "Custom Domain"
   - Add: `flatmatefinder.com`
   - Add: `www.flatmatefinder.com`
   - Render will show DNS records

2. **In Your Domain Provider:**
   - Add A record for root domain:
     - Type: `A`
     - Host: `@`
     - Value: `216.24.57.1` (Render's IP - check Render docs for latest)
   
   - Add CNAME for www:
     - Type: `CNAME`
     - Host: `www`
     - Value: `flatmate-finder.onrender.com`

3. **Wait 5-60 minutes** for DNS propagation

4. **Verify:** Visit `https://flatmatefinder.com`

---

## 🚀 **OPTION 2: Frontend on Netlify**

### **Why Netlify for Frontend?**
- ✅ Better performance for React apps
- ✅ Automatic deployments from GitHub
- ✅ Built-in CDN
- ✅ Free tier available

### **Deploy Frontend to Netlify:**

1. **Go to:** https://netlify.com
2. **Sign up/Login**
3. **Click:** "Add new site" → "Import an existing project"
4. **Connect GitHub** repository
5. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Environment variables: `VITE_API_URL=https://api.flatmatefinder.com`
6. **Deploy!**

### **Connect Custom Domain on Netlify:**

1. **Netlify Dashboard:**
   - Site settings → Domain management
   - Add custom domain: `flatmatefinder.com`
   - Netlify will show DNS records

2. **Update DNS:**
   - Add Netlify's nameservers or
   - Add A/CNAME records as shown

---

## 🚀 **OPTION 3: VPS Deployment (Advanced)**

### **Using DigitalOcean/AWS/Linode:**

#### **Setup:**
1. Create Ubuntu VPS ($5-12/month)
2. Install Nginx, Node.js, Python, PostgreSQL
3. Deploy backend with systemd
4. Deploy frontend with Nginx
5. Configure SSL with Let's Encrypt

#### **Pros:**
- Full control
- Cheaper for multiple apps
- Better performance

#### **Cons:**
- Requires Linux knowledge
- Manual setup and maintenance
- You manage security updates

**Guide:** I can provide detailed VPS setup if you want this option.

---

## 📊 **Cost Comparison**

### **Option 1: All on Render**
- Database: $7/month (after 90-day free trial)
- Backend: Free tier (or $7/month for better performance)
- Frontend: Free
- Domain: $10-15/year
- **Total: $7-14/month + domain**

### **Option 2: Netlify + Render**
- Database: $7/month
- Backend (Render): Free or $7/month
- Frontend (Netlify): Free
- Domain: $10-15/year
- **Total: $7-14/month + domain**

### **Option 3: VPS**
- VPS: $5-12/month
- Domain: $10-15/year
- **Total: $5-12/month + domain**
- (But requires more work)

---

## 🔒 **SSL Certificate (HTTPS)**

**Good news:** All options provide **FREE SSL certificates**!

- ✅ Render: Automatic SSL
- ✅ Netlify: Automatic SSL
- ✅ VPS: Free with Let's Encrypt

Your site will be `https://` automatically!

---

## 📧 **Email Setup (Optional)**

### **For Professional Emails (e.g., contact@flatmatefinder.com):**

1. **Google Workspace:** $6/user/month
2. **Zoho Mail:** Free for 5 users
3. **ProtonMail:** Free tier available

---

## 🎯 **Recommended Path for You**

Since you're buying a custom domain:

### **Best Setup:**
```
1. Buy domain from Namecheap ($12/year)
2. Deploy backend to Render ($7/month)
3. Deploy frontend to Netlify (Free)
4. Use Render PostgreSQL ($7/month)

Total: $14/month + $12/year domain
```

### **Why This Setup?**
- ✅ Professional (your own domain)
- ✅ Easy to manage
- ✅ Automatic deployments
- ✅ Free SSL
- ✅ Good performance
- ✅ Scalable

---

## 📝 **Quick Start Checklist**

- [ ] Buy domain (Namecheap/GoDaddy)
- [ ] Create Render account
- [ ] Create PostgreSQL database on Render
- [ ] Deploy backend to Render
- [ ] Deploy frontend to Netlify (or Render)
- [ ] Add custom domain to backend (api.yourdomain.com)
- [ ] Add custom domain to frontend (yourdomain.com)
- [ ] Update DNS records
- [ ] Wait for DNS propagation (5-60 min)
- [ ] Test everything!
- [ ] Set up automated backups
- [ ] Configure monitoring

---

## 🆘 **Need Help?**

I can help you with:
1. Detailed VPS setup guide
2. Specific DNS configuration
3. Troubleshooting deployment issues
4. Setting up CI/CD pipelines
5. Performance optimization

Just let me know what you need! 🚀

---

## 🎉 **Your Final Setup**

```
Domain: flatmatefinder.com
├── Frontend: https://flatmatefinder.com
├── API: https://api.flatmatefinder.com
└── Database: PostgreSQL on Render

Features:
✅ Custom domain
✅ HTTPS (SSL)
✅ Professional email (optional)
✅ Automatic deployments
✅ Database backups
✅ Monitoring
```

**You'll have a fully professional, production-ready app!** 🚀
