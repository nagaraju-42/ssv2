# 🍩 Pastry Point

Campus bakery ordering platform — Spring Boot + React.  
Browse menus, order to hostel, track deliveries, scan QR in-store.

## Quick start

### Option A — Run separately (recommended for development)

**Terminal 1 — Backend (STS or any terminal):**
```bash
cd backend
./mvnw spring-boot:run
# Windows: mvnw.cmd spring-boot:run
```
Backend starts at → http://localhost:8080  
H2 Console → http://localhost:8080/h2-console

**Terminal 2 — Frontend (VS Code terminal):**
```bash
cd frontend
npm install
npm run dev
```
Frontend starts at → http://localhost:5173

### Option B — Docker full stack
```bash
docker compose up --build
```
- Frontend → http://localhost:3000
- Backend  → http://localhost:8080
- Database → PostgreSQL at localhost:5432

---

## Demo accounts

All accounts use password: **pastry123**

| Role     | Email                        | Access |
|----------|------------------------------|--------|
| Admin    | admin@pastrypoint.local      | /admin |
| Owner    | owner@pastrypoint.local      | /owner |
| Rider    | rider1@pastrypoint.local     | /rider |
| Customer | customer@pastrypoint.local   | /orders |

## Kiosk (no login needed)
Visit `/kiosk/sweet-crust` — customers just enter name + phone.

## Features
- 🏪 Multi-store bakery listing with menus
- 🛒 Cart, checkout, order tracking with live timeline
- 📱 QR kiosk mode — no account required
- 🛵 Rider delivery portal with status updates
- 👨‍🍳 Owner dashboard — confirm orders, assign riders
- 📊 Admin platform overview
- 💳 Manual UPI + COD + Razorpay (gateway-ready)
- 📲 PWA-ready (installable on Android)
- 🌐 Mobile-first with bottom navigation

## Tech stack
- **Backend**: Spring Boot 3.3.5, Java 17, Spring Data JPA, H2 (dev), PostgreSQL (prod)
- **Frontend**: React 18, React Router 6, Vite 5, Axios
- **Deploy**: Render (backend + DB) + Vercel (frontend)

## Testing
See `TESTING_CHECKLIST.md` for the full Phase 2 test flow.

## Deployment
See `DEPLOYMENT.md` for step-by-step Render + Vercel instructions.
