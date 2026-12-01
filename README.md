# Campus Lost and Found Portal

Full-stack individual Web Technology project (Sai University): HTML/CSS/JS, Express, MongoDB.

## Setup
1. Install Node.js (LTS) and MongoDB Community or use a MongoDB Atlas connection string.
2. Open a terminal in this folder and run `npm install`.
3. Copy `.env.example` to `.env`; set `MONGO_URI` and a long random `JWT_SECRET`.
4. Seed ten sample listings: `npm run seed`.
5. Run `npm start`; visit `http://localhost:3000`.

## Demo credentials
Seed creates `admin@campus.edu` / `Admin123!` (admin) and `demo@campus.edu` / `Demo123!` (student). Change these before deployment; do not use demo passwords in a public deployment.

## Features
- Register/login (bcrypt password hashes, JWT bearer tokens)
- Item report and browsing/search filters
- Claim submission, owner approval/rejection, status updates
- User listing and claims dashboards
- Admin statistics and item/claim overview
- Extra feature: date sorting and duplicate listing warning
- Seed script creates 10 records

## API endpoints
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET /api/items` (query params: q, category, location, type, sort=oldest)
- `POST /api/items` (authenticated)
- `GET /api/items/mine` (authenticated)
- `PATCH /api/items/:id`, `DELETE /api/items/:id` (owner/admin)
- `POST /api/claims` (authenticated)
- `GET /api/claims/mine`, `GET /api/claims/received`
- `PATCH /api/claims/:id` (listing owner/admin)
- Admin: `GET /api/items/admin/stats`, `/api/items/admin/all`, `/api/claims/admin/all`

## Postman test suggestions
1. Register with valid inputs (201).
2. Register same email (409).
3. Login with correct password (200).
4. Login incorrect password (401).
5. GET items list (200).
6. GET items with category/type filters (200).
7. POST item without token (401).
8. POST item with valid token/data (201).
9. Submit claim on another user's item (201).
10. Approve/reject claim as listing owner; test non-owner denial (403).
11. Admin stats using student token (403), using admin token (200).

## Notes
Image field accepts an optional image URL; file upload/storage is not included. Add upload middleware/storage (e.g. Cloudinary) if your instructor expects uploaded files. Admin account is created by the seed script. For production, add rate limiting, stricter validation, secure hosting, HTTPS, and review all security settings.
