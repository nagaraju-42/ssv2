# Phase 2 — Local Testing Checklist

Run through every flow before deploying. Check each box.

## Setup
- [ ] Backend running at http://localhost:8080
- [ ] Frontend running at http://localhost:5173
- [ ] Console shows: ✅ Seeded 5 users, 2 stores, 20 products, 4 starter orders

---

## Customer flow
- [ ] Landing page loads with 2 store cards
- [ ] Store ratings, delivery fee, ETA visible on cards
- [ ] Click "Sweet Crust → View menu" — 4 categories show
- [ ] Veg (green) / Non-veg (red) dots on each item
- [ ] Bestseller chips show on featured items
- [ ] Add "Black Forest Pastry" (×1) — quantity picker appears
- [ ] Cart count badge appears in navbar
- [ ] Add "Veg Puff" (×2) — cart shows 3 items
- [ ] Go to checkout — form prefills if logged in
- [ ] Select "Hostel delivery" — address field appears
- [ ] Select "Manual UPI" — UPI hint box shows store UPI handle
- [ ] Enter: Name, Phone (9000000005), hostel address, place order
- [ ] Redirected to /orders with order visible
- [ ] Order timeline shows PLACED as active step

## Order tracking
- [ ] /orders page loads
- [ ] Search with phone "9000000005" — shows orders
- [ ] Order timeline visible with steps for seeded order PP-1001
- [ ] Auto-refreshes every 10 seconds (check Network tab)

## Kiosk flow
- [ ] /kiosk/sweet-crust loads without login
- [ ] Can add items using quantity picker
- [ ] Form only asks name + phone (no address, no login)
- [ ] Place guest order — success card shows order code
- [ ] Try delivery order type — should be blocked (kiosk can't do delivery)

## Owner dashboard
- [ ] Login: owner@pastrypoint.local / pastry123
- [ ] /owner shows metric cards
- [ ] Active orders queue shows seeded orders
- [ ] Order detail grid shows customer name, payment, rider, value
- [ ] "Mark Confirmed" button on PLACED order — status updates
- [ ] "Mark Preparing" — status updates
- [ ] Assign rider dropdown appears on delivery orders without rider
- [ ] Assign Akhil Rider — rider name appears on order card
- [ ] "Mark Ready for Pickup" — status updates
- [ ] "Mark Delivered" available on pickup/dine-in orders
- [ ] Cancel button available on non-completed orders

## Rider dashboard
- [ ] Login: rider1@pastrypoint.local / pastry123
- [ ] /rider shows 3 metric cards (Assigned, Active, Completed)
- [ ] Seeded order PP-1001 shows as assigned
- [ ] "Mark Out for Delivery" button visible (order is PICKED_UP)
- [ ] Click — status updates to OUT_FOR_DELIVERY
- [ ] "Mark Delivered" button appears
- [ ] Delivery instructions show in warning box if present

## Admin dashboard
- [ ] Login: admin@pastrypoint.local / pastry123
- [ ] /admin shows 4 metric cards
- [ ] Demo accounts grid shows all 5 accounts with role colors
- [ ] Recent orders section shows up to 8 latest orders

## Mobile / responsive
- [ ] Resize browser to 375px width
- [ ] Bottom nav appears with Home, Track, Cart, Login tabs
- [ ] Cart tab shows badge with item count
- [ ] Topnav disappears (hidden by CSS media query)
- [ ] All cards stack to single column
- [ ] No horizontal scroll on any page
- [ ] Buttons are tap-friendly size (min 44px height)

## CSS quality check
- [ ] Hover a store card — it lifts with spring animation
- [ ] Hover a menu card — lifts smoothly
- [ ] Hover primary button — scale + shadow effect
- [ ] Status badges show colored dot with correct color per status
- [ ] Loading state shows 3-dot bounce animation
- [ ] Metric card has orange top border accent
- [ ] Order cards have left orange border accent

---

## H2 Database check (optional)
- [ ] Visit http://localhost:8080/h2-console
- [ ] JDBC URL: jdbc:h2:mem:pastrypoint, Username: sa, no password
- [ ] Run: SELECT * FROM BAKERY_ORDERS — shows 4 seeded orders
- [ ] Run: SELECT * FROM PRODUCTS — shows 20 products
- [ ] After placing a test order: SELECT COUNT(*) FROM BAKERY_ORDERS — count increases
