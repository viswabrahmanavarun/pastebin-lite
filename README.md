# Pastebin Lite

Pastebin Lite is a simple Pastebin-like web application where users can create text pastes and share a link to view them.  
Pastes can optionally expire based on time (TTL) or view-count limits.

This project was built as part of a take-home assignment and is designed to pass automated backend tests.

---

## 🚀 Features

- Create a text paste
- Receive a shareable URL for each paste
- View pastes via browser (HTML) or API (JSON)
- Optional constraints:
  - Time-based expiry (TTL)
  - View-count limit
- Automatic paste invalidation when constraints are exceeded
- Persistent storage (serverless-safe)

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **Backend:** Node.js API Routes
- **Language:** TypeScript
- **Database / Persistence:** Upstash Redis

---

## 📦 API Endpoints

### Health Check

GET /api/healthz


Response:
```json
{
  "ok": true
}


Create a Paste
POST /api/pastes

{
  "content": "string",
  "ttl_seconds": 60,
  "max_views": 5
}
Responce
{
  "id": "string",
  "url": "https://your-app.vercel.app/p/<id>"
}

Fetch a Paste (API)
GET /api/pastes/:id
{
  "content": "string",
  "remaining_views": 4,
  "expires_at": "2026-01-01T00:00:00.000Z"
}

View a Paste (HTML)
GET /p/:id
