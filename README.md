# 🎯 LeadFlow CRM — Full Stack Mini CRM

A complete Client Lead Management System with React frontend, Node.js/Express backend, and MongoDB Atlas cloud database.

---

## 📁 Project Structure

```
leadflow-crm/
├── crm-backend/
│   ├── server.js        ← Express API (all routes)
│   ├── package.json
│   └── .env.example     ← Copy to .env and fill in your values
├── crm-frontend/
│   └── index.html       ← Single-file React app (no build step needed!)
└── README.md
```

---

## 🚀 Setup Guide

### Step 1 — MongoDB Atlas (Free Cloud DB)

1. Go to **https://cloud.mongodb.com** and create a free account
2. Create a new **free cluster** (M0 tier)
3. Click **Connect** → **Drivers** → copy the connection string
4. Replace `<password>` in the string with your DB user password
5. The connection string looks like:
   ```
   mongodb+srv://youruser:yourpass@cluster0.xxxxx.mongodb.net/crmdb
   ```

---

### Step 2 — Backend Setup

```bash
cd crm-backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Now edit .env and paste your MongoDB URI + a JWT secret

# Start the server
npm run dev       # development (with auto-reload)
# OR
npm start         # production
```

The backend will run at **http://localhost:5000**

---

### Step 3 — Create Admin Account

After starting the backend, run this once in your terminal:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"yourpassword"}'
```

Or use Postman / Thunder Client with:
- **POST** `http://localhost:5000/api/auth/register`
- Body: `{ "username": "admin", "password": "yourpassword" }`

---

### Step 4 — Frontend

Just open `crm-frontend/index.html` directly in your browser!

> No build step, no npm install, no webpack — it uses CDN React.

If your backend is running on a different URL, edit line 6 in `index.html`:
```js
const API_BASE = "http://localhost:5000/api";
// Change to your deployed backend URL when hosting
```

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create admin (one-time) |
| POST | `/api/auth/login` | Login → returns JWT token |

### Leads (all require Bearer token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leads` | List leads (search, filter, paginate) |
| GET | `/api/leads/:id` | Get single lead |
| POST | `/api/leads` | Create lead |
| PUT | `/api/leads/:id` | Update lead |
| DELETE | `/api/leads/:id` | Delete lead |
| POST | `/api/leads/:id/notes` | Add note |
| DELETE | `/api/leads/:id/notes/:noteId` | Delete note |
| GET | `/api/stats` | Dashboard stats |

### Public Webhook (for your website contact form)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/webhook/contact` | Auto-create lead from contact form |

#### Webhook Usage Example (your website contact form):
```js
fetch("https://your-backend.com/api/webhook/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "John Doe",
    email: "john@example.com",
    phone: "9876543210",
    company: "Acme Corp",
    message: "Interested in your services"
  })
});
```

---

## ☁️ Deploy to Cloud (Free)

### Backend → Render.com (Free)
1. Push your `crm-backend/` to GitHub
2. Go to **https://render.com** → New Web Service
3. Connect your repo
4. Set environment variables: `MONGO_URI`, `JWT_SECRET`, `PORT`
5. Build command: `npm install`
6. Start command: `node server.js`

### Frontend → Netlify / GitHub Pages (Free)
1. Just upload `crm-frontend/index.html`
2. Update `API_BASE` in the file to your Render backend URL
3. Done!

---

## ✨ Features

- ✅ Lead listing with search, filter by status/source, pagination
- ✅ Add / Edit / Delete leads
- ✅ Lead status updates: New → Contacted → Qualified → Converted / Lost
- ✅ Notes & follow-up tracking per lead
- ✅ Dashboard with stats and upcoming follow-ups
- ✅ Secure JWT-based admin login
- ✅ Public webhook for website contact forms
- ✅ MongoDB Atlas cloud database (no local DB needed)

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 (CDN), Vanilla CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Cloud) |
| Auth | JWT + bcrypt |
| Hosting | Render (backend) + Netlify (frontend) |
