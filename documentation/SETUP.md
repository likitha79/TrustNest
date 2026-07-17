# TrustNest — Setup Guide

This guide walks through configuring the external services TrustNest integrates
with. During the landing-page phase the app runs without these — the API boots
and the frontend works — but the following are required to enable full
functionality in later phases.

## 1. MongoDB Atlas

1. Create a free cluster at <https://www.mongodb.com/atlas>.
2. Create a database user and allow your IP (or `0.0.0.0/0` for development).
3. Copy the connection string into `backend/.env` as `MONGODB_URI`.

## 2. Firebase Authentication

1. Create a project at <https://console.firebase.google.com>.
2. Enable **Authentication** and your preferred sign-in providers.
3. **Web app (frontend):** copy the web config into `frontend/.env`
   (`VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`,
   `VITE_FIREBASE_PROJECT_ID`).
4. **Admin SDK (backend):** generate a service-account key (Project Settings →
   Service Accounts) and set `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and
   `FIREBASE_PRIVATE_KEY` in `backend/.env`. Escape newlines in the private key
   as `\n` and wrap the value in quotes.

## 3. Cloudinary

1. Create an account at <https://cloudinary.com>.
2. From the dashboard copy the cloud name, API key and API secret into
   `backend/.env` (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`,
   `CLOUDINARY_API_SECRET`).

## 4. Google Gemini

1. Create an API key at <https://aistudio.google.com/app/apikey>.
2. Set `GEMINI_API_KEY` in `backend/.env` (optionally override `GEMINI_MODEL`).

## 5. JWT

Set a strong random `JWT_SECRET` in `backend/.env`, for example:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## 6. Run

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

Open <http://localhost:5173>. The hero card's status pill confirms the frontend
can reach the backend.
