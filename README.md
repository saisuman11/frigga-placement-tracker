# Placement Application Tracker

A MERN-stack web application built for the Frigga Cloud Software Developer Intern assessment. It helps students track placement applications, rounds, CTC and outcomes in one dashboard.

## Features
- Create, read, update and delete (CRUD) job applications
- Search by company, role or location
- Filter by status: Applied, OA, Interview, Offer, Rejected, Withdrawn
- Dashboard statistics: total applications, interviews, offers, success rate
- Form and API validation with clear error messages
- MongoDB persistence with Mongoose, plus an automatic in-memory fallback so the app still runs without a database

## Tech Stack
- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Database:** MongoDB + Mongoose (in-memory fallback if unavailable)
- **Tests:** Node built-in test runner

## Project Structure
```
frigga-placement-tracker/
  server/          Express API (models, routes, validation, tests)
  client/          React + Vite frontend
  .env.example     Environment variable template
```

## Setup
### 1. Backend
```bash
npm install
cp .env.example .env   # optional; edit MONGODB_URI if you have MongoDB
npm start              # http://localhost:5000
```
If MongoDB is not running, the server automatically uses an in-memory store (data resets on restart) and `GET /api/health` reports `"database":"in-memory-fallback"`.

### 2. Frontend (new terminal)
```bash
cd client
npm install
npm run dev            # http://localhost:5173
```
The Vite dev server proxies `/api` requests to the backend on port 5000.

### 3. Production build
```bash
cd client && npm run build   # outputs client/dist, served by Express if present
```

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health + database mode |
| GET | `/api/applications?search=&status=` | List, search and filter |
| GET | `/api/applications/stats` | Dashboard statistics |
| GET | `/api/applications/:id` | One application |
| POST | `/api/applications` | Create (company and role required) |
| PUT | `/api/applications/:id` | Update |
| DELETE | `/api/applications/:id` | Delete |

Example:
```bash
curl -X POST http://localhost:5000/api/applications \
  -H "Content-Type: application/json" \
  -d '{"company":"Frigga Cloud","role":"Software Developer Intern","status":"Applied","ctc":8}'
```

## Tests
```bash
npm test
```
Covers validation rules, dashboard statistics and in-memory CRUD logic.

## Design decisions
- **One status model everywhere:** the same six statuses (Applied, OA, Interview, Offer, Rejected, Withdrawn) are used in the React form, the API validation and the dashboard statistics, so counts can never drift from the data.
- **Validation on the server, not only in the form:** `server/utils/validate.js` rejects missing company/role, unknown statuses and negative CTC with a 400 response listing every error, so the API stays correct even when called directly with curl.
- **Runs with or without MongoDB:** with `MONGODB_URI` set, data persists through Mongoose; without it, an in-memory store with the same interface is used automatically. This keeps the demo runnable anywhere while the production path is unchanged — the trade-off is that in-memory data resets on restart, which `GET /api/health` reports openly.
- **Stats computed from live data:** total, interviews, offers and success rate are derived from the stored applications on each request, never stored separately.

## Limitations and next steps
- No authentication yet — the natural next step is per-user accounts (JWT) so each student sees only their own applications.
- In-memory fallback is for demo use only; a deployed version should always run against MongoDB.
- Future: deadline reminders, CSV import/export, and round-by-round history per application.

## Author
Guttula Sai Suman — B.Tech CSE, GITAM University Hyderabad (2027)
