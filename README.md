# RTROM Admin Controls

This repository contains **only the Admin Controls scope** of the restaurant platform.

## Tech stack
- Backend: Spring Boot 3.x, Java 21, Maven
- Frontend: React 18, Vite, TailwindCSS, React Router, Zustand

## Implemented admin features
- View all reservations by selected date.
- Confirm, reject, or cancel any reservation.
- Manually assign a table to a walk-in customer.
- View real-time floor map and occupancy with periodic refresh.

---

## Backend (`/backend`)
### APIs implemented
- `GET /api/tables`
- `PUT /api/tables/{id}/status`
- `GET /api/tables/occupancy`
- `GET /api/reservations?date=YYYY-MM-DD`
- `PUT /api/reservations/{id}/confirm`
- `PUT /api/reservations/{id}/reject`
- `PUT /api/reservations/{id}/cancel`
- `POST /api/reservations/walk-in`

### Run backend
```bash
cd backend
mvn spring-boot:run
```

---

## Frontend (`/frontend`)
### Run frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173/admin`.
