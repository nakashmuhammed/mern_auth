# MERN Stack Authentication App

A complete authentication application built with **MongoDB Atlas**, **Express.js**, **React**, and **Node.js**, styled with **Tailwind CSS**.

## Project Structure

```text
login/
├── client/                  # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── api/axios.js     # Axios instance + JWT Authorization interceptor
│   │   ├── components/      # ProtectedRoute & PublicOnlyRoute guards
│   │   ├── context/         # AuthContext (session state, login, register, logout)
│   │   ├── pages/           # LoginPage, RegisterPage, HomePage
│   │   ├── App.jsx          # Router setup
│   │   └── main.jsx
│   ├── .env                 # Local frontend env (VITE_API_URL)
│   ├── .env.example
│   └── vercel.json          # SPA rewrite rules for Vercel
└── server/                  # Node.js + Express + Mongoose backend
    ├── config/db.js         # MongoDB Atlas connection helper
    ├── controllers/         # Request handlers (register, login, getMe)
    ├── middleware/          # JWT verification middleware (protect)
    ├── models/User.js       # Mongoose schema + bcrypt password hashing
    ├── routes/authRoutes.js # /api/auth/* endpoints
    ├── .env                 # Local backend secrets (not committed to Git)
    ├── .env.example
    ├── server.js            # Express app entry point
    └── vercel.json          # Serverless Express config for Vercel
```

## Local Setup

### 1. Configure MongoDB Atlas
1. Create a free cluster in MongoDB Atlas.
2. Create a database user (username & password) under **Database Access**.
3. Allow your IP (or `0.0.0.0/0` for development/Vercel) under **Network Access**.
4. Copy your connection string (`mongodb+srv://...`) and paste it into `server/.env` as `MONGO_URI`.

### 2. Start the Backend (`server`)
```bash
cd server
npm run dev
```
Server runs on `http://localhost:5000`.

### 3. Start the Frontend (`client`)
```bash
cd client
npm run dev
```
Frontend runs on `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Health check |
| `POST` | `/api/auth/register` | Public | Create user, hash password, return JWT |
| `POST` | `/api/auth/login` | Public | Verify credentials with bcrypt, return JWT |
| `GET` | `/api/auth/me` | Private | Verify JWT via `authMiddleware` and return user |

## Deploying to Vercel via GitHub

Deploy `server` and `client` as two Vercel projects from the same GitHub repository:

1. **Backend Vercel Project**:
   - Root Directory: `server`
   - Environment Variables: `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=7d`, `CLIENT_URL=https://your-frontend.vercel.app`
2. **Frontend Vercel Project**:
   - Root Directory: `client`
   - Environment Variables: `VITE_API_URL=https://your-backend.vercel.app`
