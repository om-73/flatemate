# 🔍 Database Management Quick Reference

## Current Setup
- **Development:** SQLite (`flatmate_finder.db`)
- **Production:** PostgreSQL (cloud-hosted)

---

## 📊 How to Check Data in Production

### **Option 1: pgAdmin (Easiest - GUI)**
1. Download: https://www.pgadmin.org/download/
2. Install and open
3. Add server with your DATABASE_URL credentials
4. Browse tables visually
5. Run queries with GUI

**Pros:** Easy to use, visual, no commands needed
**Best for:** Beginners, quick data checks

---

### **Option 2: Supabase Dashboard (If using Supabase)**
1. Login to https://supabase.com
2. Select your project
3. Click "Table Editor" in sidebar
4. View/edit all tables
5. Real-time updates

**Pros:** Built-in, no setup, real-time
**Best for:** Quick checks, real-time monitoring

---

### **Option 3: Render Dashboard (If using Render)**
1. Login to https://render.com
2. Go to your PostgreSQL database
3. Click "Connect" tab
4. Use "External Connection" string
5. Connect with any PostgreSQL client

**Pros:** Direct from hosting provider
**Best for:** Quick connection info

---

### **Option 4: Command Line (psql)**

```bash
# Connect to production database
psql "your-database-url-here"

# Common queries:
\dt                              # List all tables
\d users                         # Show users table structure
SELECT COUNT(*) FROM users;      # Count users
SELECT * FROM users LIMIT 10;    # View first 10 users
SELECT * FROM flats WHERE city='Bangalore'; # Filter flats
\q                               # Quit
```

**Pros:** Fast, scriptable, powerful
**Best for:** Developers, automation

---

### **Option 5: Python Script**

Create `check_production_db.py`:

```python
import os
import psycopg2
from urllib.parse import urlparse

# Your production DATABASE_URL
DATABASE_URL = "postgresql://user:password@host:5432/database"

# Parse URL
result = urlparse(DATABASE_URL)
username = result.username
password = result.password
database = result.path[1:]
hostname = result.hostname
port = result.port

# Connect
conn = psycopg2.connect(
    database=database,
    user=username,
    password=password,
    host=hostname,
    port=port
)

cursor = conn.cursor()

# View users
print("=== USERS ===")
cursor.execute("SELECT id, name, email, verification_status FROM users LIMIT 10")
for row in cursor.fetchall():
    print(f"ID: {row[0]}, Name: {row[1]}, Email: {row[2]}, Status: {row[3]}")

# View flats
print("\n=== FLATS ===")
cursor.execute("SELECT id, location, city, rent, bhk FROM flats LIMIT 10")
for row in cursor.fetchall():
    print(f"ID: {row[0]}, Location: {row[1]}, City: {row[2]}, Rent: ₹{row[3]}, BHK: {row[4]}")

# View flatmates
print("\n=== FLATMATES ===")
cursor.execute("SELECT id, gender, budget, profession, city FROM flatmates LIMIT 10")
for row in cursor.fetchall():
    print(f"ID: {row[0]}, Gender: {row[1]}, Budget: ₹{row[2]}, Profession: {row[3]}, City: {row[4]}")

# Statistics
print("\n=== STATISTICS ===")
cursor.execute("SELECT COUNT(*) FROM users")
print(f"Total Users: {cursor.fetchone()[0]}")

cursor.execute("SELECT COUNT(*) FROM flats")
print(f"Total Flats: {cursor.fetchone()[0]}")

cursor.execute("SELECT COUNT(*) FROM flatmates")
print(f"Total Flatmates: {cursor.fetchone()[0]}")

conn.close()
```

Run it:
```bash
pip install psycopg2-binary
python3 check_production_db.py
```

**Pros:** Customizable, can automate
**Best for:** Custom reports, automation

---

## 🔐 Common Database Queries

### **User Management**
```sql
-- View all users
SELECT id, name, email, verification_status, created_at 
FROM users 
ORDER BY created_at DESC;

-- Find user by email
SELECT * FROM users WHERE email = 'user@example.com';

-- Count verified users
SELECT COUNT(*) FROM users WHERE verification_status = 'verified';

-- Recent signups (last 7 days)
SELECT name, email, created_at 
FROM users 
WHERE created_at > NOW() - INTERVAL '7 days';
```

### **Flat Listings**
```sql
-- View all flats
SELECT id, location, city, area, rent, bhk, sharing_type 
FROM flats 
ORDER BY created_at DESC;

-- Flats in specific city
SELECT * FROM flats WHERE city = 'Bangalore';

-- Flats by rent range
SELECT location, rent, bhk 
FROM flats 
WHERE rent BETWEEN 10000 AND 30000;

-- Available flats
SELECT * FROM flats WHERE availability = true;

-- Most expensive flats
SELECT location, city, rent 
FROM flats 
ORDER BY rent DESC 
LIMIT 10;
```

### **Flatmate Profiles**
```sql
-- View all flatmates
SELECT id, gender, budget, profession, city, area 
FROM flatmates 
ORDER BY created_at DESC;

-- Flatmates in city
SELECT * FROM flatmates WHERE city = 'Bangalore';

-- Flatmates by budget
SELECT gender, budget, profession, city 
FROM flatmates 
WHERE budget < 20000;
```

### **Analytics**
```sql
-- Users by city
SELECT city, COUNT(*) as count 
FROM flats 
GROUP BY city 
ORDER BY count DESC;

-- Average rent by city
SELECT city, AVG(rent) as avg_rent 
FROM flats 
GROUP BY city;

-- Popular BHK types
SELECT bhk, COUNT(*) as count 
FROM flats 
GROUP BY bhk 
ORDER BY count DESC;

-- Sharing type distribution
SELECT sharing_type, COUNT(*) as count 
FROM flats 
GROUP BY sharing_type;
```

---

## 🛠️ Database Maintenance

### **Backup Database**
```bash
# Full backup
pg_dump "your-database-url" > backup_$(date +%Y%m%d).sql

# Backup specific table
pg_dump "your-database-url" -t users > users_backup.sql

# Restore from backup
psql "your-database-url" < backup_20250122.sql
```

### **Clean Up Old Data**
```sql
-- Delete old unverified users (older than 30 days)
DELETE FROM users 
WHERE verification_status = 'unverified' 
AND created_at < NOW() - INTERVAL '30 days';

-- Delete inactive flats (older than 90 days)
DELETE FROM flats 
WHERE availability = false 
AND created_at < NOW() - INTERVAL '90 days';
```

---

## 📈 Monitoring Queries

### **Daily Stats**
```sql
-- New users today
SELECT COUNT(*) FROM users 
WHERE DATE(created_at) = CURRENT_DATE;

-- New flats today
SELECT COUNT(*) FROM flats 
WHERE DATE(created_at) = CURRENT_DATE;

-- Active users (logged in last 7 days)
-- (You'll need to add last_login column for this)
```

### **Database Size**
```sql
-- Total database size
SELECT pg_size_pretty(pg_database_size('flatmate_finder'));

-- Table sizes
SELECT 
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

---

## 🚨 Troubleshooting

### **Can't Connect to Database**
1. Check DATABASE_URL is correct
2. Verify database is running (check Render/Supabase dashboard)
3. Check firewall/network settings
4. Verify credentials haven't expired

### **Slow Queries**
```sql
-- Add indexes for better performance
CREATE INDEX idx_flats_city ON flats(city);
CREATE INDEX idx_flats_rent ON flats(rent);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_flatmates_city ON flatmates(city);
```

### **Database Full**
1. Check database size limit on your plan
2. Delete old/unnecessary data
3. Upgrade to larger plan
4. Archive old data to separate storage

---

## 🔒 Security Checklist

- [ ] Never share DATABASE_URL publicly
- [ ] Use strong passwords
- [ ] Enable SSL connections
- [ ] Regular backups (automated)
- [ ] Limit database access (use read-only users for analytics)
- [ ] Monitor for suspicious activity
- [ ] Keep PostgreSQL version updated

---

## 📞 Quick Help

**Render Support:** https://render.com/docs/databases
**Supabase Support:** https://supabase.com/docs/guides/database
**PostgreSQL Docs:** https://www.postgresql.org/docs/

---

## 💡 Pro Tips

1. **Use pgAdmin for visual browsing** - Easiest for beginners
2. **Set up automated backups** - Don't lose your data!
3. **Create read-only database user** - For safe analytics
4. **Monitor database size** - Avoid hitting limits
5. **Index frequently queried columns** - Better performance
6. **Use connection pooling** - Handle more users
7. **Regular maintenance** - Keep database healthy

---

## 🎯 Summary

**For Quick Checks:**
→ Use pgAdmin or Supabase Dashboard

**For Automation:**
→ Use Python scripts or psql commands

**For Production:**
→ Set up monitoring and automated backups

**For Security:**
→ Never commit credentials, use environment variables

You're all set to manage your production database! 🚀
