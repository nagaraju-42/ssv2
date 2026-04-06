# Deployment Guide — Render (backend) + Vercel (frontend)

## Prerequisites
- GitHub account with this repo pushed
- Render account (render.com) — free tier is fine
- Vercel account (vercel.com) — free tier is fine

---

## Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "Pastry Point MVP"
git remote add origin https://github.com/YOUR_USERNAME/pastry-point.git
git push -u origin main
```

---

## Step 2 — Create PostgreSQL on Render

1. render.com → New → PostgreSQL
2. Name: `pastrypoint-db`  
3. Free tier → Create Database
4. Copy the **Internal Database URL** (starts with `postgres://`)

---

## Step 3 — Deploy backend on Render

1. render.com → New → Web Service
2. Connect your GitHub repo
3. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `./mvnw -DskipTests clean package`
   - **Start Command**: `java -jar target/backend-0.0.1-SNAPSHOT.jar --spring.profiles.active=render`
   - **Instance Type**: Free
4. Environment Variables (click Add):
   | Key | Value |
   |-----|-------|
   | `SPRING_DATASOURCE_URL` | paste Internal DB URL from Step 2 |
   | `SPRING_DATASOURCE_USERNAME` | from Render DB dashboard |
   | `SPRING_DATASOURCE_PASSWORD` | from Render DB dashboard |
   | `FRONTEND_URL` | leave blank for now, update after Step 4 |
   | `SPRING_PROFILES_ACTIVE` | `render` |
5. Click **Create Web Service**
6. Wait 5-8 minutes for first deploy
7. Test: visit `https://YOUR-BACKEND.onrender.com/api/health`  
   Expected: `{"success":true,"message":"Pastry Point is running.","data":"UP"}`

---

## Step 4 — Deploy frontend on Vercel

1. vercel.com → New Project → Import your GitHub repo
2. **Framework Preset**: Vite
3. **Root Directory**: `frontend`
4. **Environment Variables**:
   | Key | Value |
   |-----|-------|
   | `VITE_API_BASE_URL` | `https://YOUR-BACKEND.onrender.com/api` |
5. Click Deploy
6. Copy your Vercel URL (e.g. `https://pastry-point.vercel.app`)

---

## Step 5 — Update CORS on Render

Go back to Render → your backend service → Environment Variables:
- Set `FRONTEND_URL` = `https://pastry-point.vercel.app`  

Click **Save Changes** → backend will redeploy (~2 min).

---

## Step 6 — Verify end-to-end

1. Open your Vercel URL
2. Should see landing page with 2 stores
3. Login as `owner@pastrypoint.local` / `pastry123`
4. Place a test order

---

## Important notes

**Cold start**: Render free tier sleeps after 15 min of inactivity.  
First request after sleep takes 30-60 seconds. Visit the health URL  
2 minutes before any demo to pre-warm it.

**Seed data**: Runs automatically on first startup when the DB is empty.  
If you redeploy or restart, seed data won't duplicate (it checks count > 0).

**HTTPS**: Both Render and Vercel give you free HTTPS automatically.  
No certificate setup needed.
