# MERN Item Manager — Lab Test Starter

## Project Structure

```
mern-item-manager/
├── backend/          ← Node.js + Express + MongoDB
│   ├── models/
│   │   └── Item.js       ← Mongoose model (ADD YOUR FIELD HERE)
│   ├── routes/
│   │   └── itemRoutes.js ← CRUD routes
│   ├── server.js
│   ├── .env.example      ← Copy to .env and fill in your values
│   └── package.json
│
└── frontend/         ← React app
    ├── src/
    │   ├── api/
    │   │   └── itemApi.js    ← Axios API calls (UPDATE URL FOR DEPLOYMENT)
    │   ├── components/
    │   │   ├── ItemForm.js   ← Add/Edit form (ADD YOUR FIELD HERE)
    │   │   └── ItemCard.js   ← Display card (SHOW YOUR FIELD HERE)
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Quick Start

### 1. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB Atlas connection string
npm run dev
```

### 2. Setup Frontend
```bash
cd frontend
npm install
npm start
```

The frontend proxies API calls to `localhost:5000` during development (set in `package.json`).

---

## Lab Task — What you need to do

### Step 1 — Run locally
Get both servers running with your own MongoDB Atlas connection string.

### Step 2 — Add a new field
Choose ONE new field (e.g., `category`, `quantity`, `priority`, `status`) and:
- [ ] Add it to `backend/models/Item.js`
- [ ] Update `backend/routes/itemRoutes.js` POST route to include it
- [ ] Add an input in `frontend/src/components/ItemForm.js`
- [ ] Display it in `frontend/src/components/ItemCard.js`

### Step 3 — Push to GitHub
Create a public repo and push this project.

### Step 4 — Deploy backend (Render/Railway)
- Root directory: `backend`
- Start command: `node server.js`
- Add `MONGO_URI` env var in Render settings

### Step 5 — Deploy frontend (Netlify/Vercel)
- Root directory: `frontend`
- Build command: `npm run build`
- Publish directory: `build`
- Add env var: `REACT_APP_API_URL=https://your-backend.onrender.com`

---

## Existing Fields
| Field | Type | Required |
|-------|------|----------|
| name | String | Yes |
| description | String | No |
| price | Number | Yes |
| inStock | Boolean | No (default: true) |

> Items are stored in MongoDB Atlas in the `itemmanager` database, `items` collection.
