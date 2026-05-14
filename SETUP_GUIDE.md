# 🚀 AuthVault — Step-by-Step VS Code Setup Guide

## 📁 Final Project Structure

```
login-system/
├── public/
│   ├── login.html       ← Login & Register UI
│   ├── dashboard.html   ← Protected dashboard page
│   ├── style.css        ← All styles
│   └── app.js           ← Frontend JavaScript
├── server.js            ← Node.js + Express backend
├── package.json         ← Project config & dependencies
└── SETUP_GUIDE.md       ← This file
```

---

## ✅ STEP 1 — Install Prerequisites

### Install Node.js
1. Go to → https://nodejs.org
2. Download **LTS version** (recommended)
3. Install it (keep all defaults)
4. Verify installation — open **Terminal** and run:
```bash
node -v
npm -v
```
Both should print version numbers (e.g., `v20.x.x` and `10.x.x`)

---

## ✅ STEP 2 — Open Project in VS Code

1. Open **VS Code**
2. Go to **File → Open Folder**
3. Select the `login-system` folder
4. You'll see all files in the Explorer panel on the left

> 💡 Tip: Install the **"REST Client"** VS Code extension to test API routes directly inside VS Code.

---

## ✅ STEP 3 — Open the Integrated Terminal

In VS Code:
- Press `Ctrl + `` ` (backtick) on Windows/Linux
- Press `Cmd + `` ` on Mac

Or go to **Terminal → New Terminal** from the top menu.

Make sure you are inside the `login-system` folder:
```bash
cd login-system
```

---

## ✅ STEP 4 — Install Dependencies

Run this command in the terminal:
```bash
npm install
```

This reads `package.json` and installs:
- **express** — Web server framework
- **bcryptjs** — Password hashing
- **jsonwebtoken** — JWT token creation & verification
- **nodemon** — Auto-restarts server on file changes (dev only)

A `node_modules/` folder will appear — this is normal.

---

## ✅ STEP 5 — Understanding Each File

### 📄 server.js (Backend)
| Section | What it does |
|---|---|
| `express.static(...)` | Serves HTML/CSS/JS files from `/public` |
| `POST /api/register` | Validates input, hashes password, saves user |
| `POST /api/login` | Checks credentials, returns JWT token |
| `GET /api/me` | Protected route — returns logged-in user data |
| `authMiddleware` | Reads & verifies the JWT from request headers |

### 📄 public/login.html (Frontend UI)
- Contains both **Login** and **Register** forms
- Tab switcher toggles between them
- Links to `style.css` and `app.js`

### 📄 public/style.css (Styles)
- CSS variables for easy theming
- Dark theme with animated glow background
- Responsive layout for mobile & desktop

### 📄 public/app.js (Frontend Logic)
| Function | What it does |
|---|---|
| `handleLogin()` | Calls `POST /api/login`, stores JWT in localStorage |
| `handleRegister()` | Calls `POST /api/register` |
| `switchTab()` | Switches between Login / Register tabs |
| `togglePass()` | Shows/hides password field |

### 📄 public/dashboard.html (Protected Page)
- Calls `GET /api/me` with JWT token in header
- If token is missing/invalid → redirects to login
- Shows user's name, email, join date

---

## ✅ STEP 6 — Start the Server

### For development (auto-restarts on changes):
```bash
npm run dev
```

### For production / normal start:
```bash
npm start
```

You should see:
```
  ⬡  AuthVault running at http://localhost:3000
```

---

## ✅ STEP 7 — Open in Browser

Open your browser and go to:
```
http://localhost:3000
```

You'll see the **Login & Registration** page.

---

## ✅ STEP 8 — Test the App

### Register a new user:
1. Click the **Register** tab
2. Enter: Name, Email, Password
3. Click **Create Account**
4. Success message → switches to Login tab

### Login:
1. Enter your registered email & password
2. Click **Sign In**
3. You'll be redirected to the **Dashboard**

### View registered users (dev helper):
```
http://localhost:3000/api/users
```

---

## ✅ STEP 9 — Test API with REST Client (Optional)

Install the **REST Client** extension in VS Code, then create a file `test.http`:

```http
### Register
POST http://localhost:3000/api/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}

### Login
POST http://localhost:3000/api/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secret123"
}

### Get Profile (paste your token below)
GET http://localhost:3000/api/me
Authorization: Bearer YOUR_TOKEN_HERE
```

Click **"Send Request"** above each block to test.

---

## 🔒 How JWT Authentication Works

```
1. User logs in with email + password
         ↓
2. Server verifies credentials
         ↓
3. Server creates a JWT token (signed with secret key)
         ↓
4. Token sent back to browser → stored in localStorage
         ↓
5. Every protected request sends: Authorization: Bearer <token>
         ↓
6. Server verifies token on each request
         ↓
7. If valid → returns data. If invalid → 401 Unauthorized
```

---

## 🛠 Common Errors & Fixes

| Error | Fix |
|---|---|
| `Cannot find module 'express'` | Run `npm install` again |
| `EADDRINUSE: port 3000` | Another app uses 3000. Change PORT in server.js to 3001 |
| `Server unreachable` in browser | Make sure `npm run dev` is running in terminal |
| Token not working | localStorage may be stale — clear browser storage |

---

## 🚀 Next Steps (Upgrade Ideas)

- [ ] Connect to **MongoDB** (using Mongoose) instead of in-memory array
- [ ] Add **email verification** on registration
- [ ] Add **forgot password** with reset email
- [ ] Use **environment variables** via `.env` + `dotenv` package
- [ ] Deploy to **Railway**, **Render**, or **Heroku**

---

## 📦 Environment Variables (Production Best Practice)

Create a `.env` file in the root:
```
PORT=3000
JWT_SECRET=your_very_long_random_secret_here
```

Install dotenv:
```bash
npm install dotenv
```

Add to top of `server.js`:
```js
require('dotenv').config();
```

> ⚠️ Never commit `.env` to Git. Add it to `.gitignore`.
