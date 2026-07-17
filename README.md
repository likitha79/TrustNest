# TrustNest

> **Protect Today. Support Tomorrow.**

TrustNest is a secure, AI-powered digital vault that helps people organize their
financial assets, store important documents, nominate trusted beneficiaries, and
give loved ones AI-assisted guidance for filing claims — so families never have to
scramble to locate bank accounts, investments, insurance, loans, wallets, or
subscriptions after an unexpected loss.

> **Note:** This is the hackathon build. It uses **fictional/sample data only**.
> Nothing is hardcoded — the architecture is production-ready so real users can
> add real data and documents later without changing the application.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Commands](#commands)
- [Environment Variables](#environment-variables)
- [Sample Data & Seeding](#sample-data--seeding)
- [API](#api)
- [Deployment](#deployment)
- [Roadmap](#roadmap)

---

## Tech Stack

**Frontend:** React + Vite, Tailwind CSS, Framer Motion, React Router, Axios,
React Hook Form, React Icons, React Hot Toast, Recharts

**Backend:** Node.js, Express.js

**Database:** MongoDB Atlas (Mongoose)

**Auth:** Firebase Authentication + JWT

**Storage:** Cloudinary

**AI:** Google Gemini API

**Deployment:** Frontend on Vercel, Backend on Render

---

## Project Structure

```
TrustNest/
├── frontend/                 # React + Vite client
│   ├── public/
│   └── src/
│       ├── animations/       # Shared Framer Motion variants
│       ├── assets/
│       ├── components/       # UI + landing sections
│       │   ├── landing/
│       │   └── ui/
│       ├── config/           # Client env + site config
│       ├── contexts/         # React contexts (theme, …)
│       ├── data/             # Sample landing content
│       ├── hooks/            # Reusable hooks
│       ├── layouts/          # Page layouts
│       ├── pages/            # Route pages
│       ├── services/         # Axios client + API services
│       ├── styles/           # Global styles / Tailwind entry
│       └── utils/            # Helpers
│
├── backend/                  # Node + Express API
│   └── src/
│       ├── config/           # env, database, firebase, cloudinary, gemini
│       ├── controllers/      # Request handlers
│       ├── middleware/       # auth, error, logging, validation
│       ├── models/           # Mongoose schemas
│       ├── routes/           # API route definitions
│       ├── seed/             # Database seeding
│       ├── services/         # Business logic (AI, …)
│       ├── utils/            # Logger, ApiError, helpers
│       ├── validators/       # express-validator chains
│       ├── app.js            # Express app factory
│       └── server.js         # Bootstrap + listen
│
├── documentation/            # Architecture & setup docs
├── sample_data/              # Fictional JSON used by the seeder
├── sample_documents/         # Placeholder document assets
└── README.md
```

---

## Prerequisites

- **Node.js** >= 18 (developed on Node 20)
- **npm** >= 9
- A **MongoDB Atlas** cluster (or any MongoDB connection string)
- Accounts/keys for **Firebase**, **Cloudinary**, and **Google Gemini**
  (optional during this phase — the app boots and the landing page works
  without them)

---

## Installation

Clone the repository, then install each workspace independently.

```bash
git clone https://github.com/likitha79/TrustNest.git
cd TrustNest

# Backend
cd backend
cp .env.example .env      # fill in values
npm install

# Frontend (in a second terminal)
cd ../frontend
cp .env.example .env      # fill in values
npm install
```

---

## Commands

### Backend (`/backend`)

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start the API with nodemon (hot reload)  |
| `npm start`         | Start the API                            |
| `npm run seed`      | Seed the database with sample data       |
| `npm run lint`      | Lint the backend                         |
| `npm run lint:fix`  | Lint and auto-fix                        |

### Frontend (`/frontend`)

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server (port 5173)|
| `npm run build`   | Production build                     |
| `npm run preview` | Preview the production build         |
| `npm run lint`    | Lint the frontend                    |

Run the backend first (default `http://localhost:5000`), then the frontend
(`http://localhost:5173`). The landing page's hero card shows a live
"API connected / offline" indicator reflecting whether it can reach the backend.

---

## Environment Setup

All configuration is loaded **only** from environment variables — no secrets are
hardcoded anywhere in the codebase. Each workspace ships a committed
`.env.example` listing every variable it needs; your real `.env` files are
git-ignored and must never be committed.

Create your local env files by copying the examples:

```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env
```

Then open each `.env` and fill in real values (see the tables below and the
[Firebase setup](#firebase-setup) section). Notes:

- `.gitignore` excludes `.env`, `.env.*`, and `serviceAccountKey.json`; only the
  `*.env.example` templates are tracked.
- **Firebase Admin (backend)** credentials are read from environment variables
  (`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) — the
  server does **not** read a JSON key file, so nothing needs to be committed.
  When you download a service-account key from the Firebase console, copy the
  three fields into `backend/.env` (wrap the private key in quotes, keeping the
  `\n` escapes). If you prefer to keep the raw JSON on disk locally, save it as
  `backend/serviceAccountKey.json` — it is already git-ignored — and copy its
  values into `.env`.
- The apps **fail-soft**: with variables missing they still boot and the landing
  page renders; features that need a given integration simply stay disabled.

---

## Environment Variables

Never commit `.env` files. Copy the provided `.env.example` in each workspace.

### Backend (`backend/.env`)

| Variable                 | Description                                        |
| ------------------------ | -------------------------------------------------- |
| `PORT`                   | API port (default `5000`)                          |
| `NODE_ENV`               | `development` / `production`                       |
| `CORS_ORIGINS`           | Comma-separated allowed frontend origins           |
| `MONGODB_URI`            | MongoDB Atlas connection string                    |
| `JWT_SECRET`             | Secret used to sign/verify access JWTs             |
| `JWT_EXPIRES_IN`         | Access-token lifetime (default `1h`)               |
| `JWT_REFRESH_SECRET`     | Refresh-token secret (falls back to `JWT_SECRET`)  |
| `JWT_REFRESH_EXPIRES_IN` | Refresh-token lifetime (default `30d`)             |
| `FIREBASE_PROJECT_ID`    | Firebase service-account project id                |
| `FIREBASE_CLIENT_EMAIL`  | Firebase service-account client email              |
| `FIREBASE_PRIVATE_KEY`   | Firebase service-account private key (`\n` escaped)|
| `GEMINI_API_KEY`         | Google Gemini API key                              |
| `GEMINI_MODEL`           | Gemini model name (default `gemini-1.5-flash`)     |
| `CLOUDINARY_CLOUD_NAME`  | Cloudinary cloud name                              |
| `CLOUDINARY_API_KEY`     | Cloudinary API key                                 |
| `CLOUDINARY_API_SECRET`  | Cloudinary API secret                              |

### Frontend (`frontend/.env`)

| Variable                    | Description                        |
| --------------------------- | ---------------------------------- |
| `VITE_BACKEND_URL`                 | Backend base URL (no trailing `/`) |
| `VITE_FIREBASE_API_KEY`            | Firebase web API key               |
| `VITE_FIREBASE_AUTH_DOMAIN`        | Firebase auth domain               |
| `VITE_FIREBASE_PROJECT_ID`         | Firebase project id                |
| `VITE_FIREBASE_STORAGE_BUCKET`     | Firebase storage bucket (optional) |
| `VITE_FIREBASE_MESSAGING_SENDER_ID`| Firebase sender id (optional)      |
| `VITE_FIREBASE_APP_ID`             | Firebase web app id                |

---

## Sample Data & Seeding

Fictional data lives in `sample_data/` as JSON (`assets.json`,
`beneficiaries.json`, `documents.json`). The seeder reads those files — no values
are hardcoded in the script.

```bash
cd backend
npm run seed   # requires MONGODB_URI to be set
```

The seed is idempotent: it clears the sample owner's records before inserting.

---

## API

Base path: `/api/v1`

| Method   | Endpoint               | Auth   | Description                                  |
| -------- | ---------------------- | ------ | -------------------------------------------- |
| `GET`    | `/api/v1`              | —      | API welcome/version info                     |
| `GET`    | `/api/v1/health`       | —      | Health + integration status (db/firebase/…)  |
| `POST`   | `/api/v1/auth/signup`  | —      | Register (exchanges a Firebase ID token)     |
| `POST`   | `/api/v1/auth/login`   | —      | Email/password login                         |
| `POST`   | `/api/v1/auth/google`  | —      | Google sign-in / auto-provision              |
| `POST`   | `/api/v1/auth/verify`  | —      | Sync email-verification status               |
| `POST`   | `/api/v1/auth/refresh` | —      | Exchange a refresh token for a new access token |
| `GET`    | `/api/v1/auth/profile` | Bearer | Current user profile                         |
| `PATCH`  | `/api/v1/auth/profile` | Bearer | Update profile (name, avatar)                |
| `POST`   | `/api/v1/auth/logout`  | Bearer | Logout (client clears tokens)                |
| `DELETE` | `/api/v1/auth/delete`  | Bearer | Delete account (local + Firebase)            |

Feature routers (assets, beneficiaries, documents, AI guidance) are added in
later phases.

### Frontend routes

| Route              | Access        | Description                          |
| ------------------ | ------------- | ------------------------------------ |
| `/`                | Public        | Landing page                         |
| `/login`           | Guest only    | Login                                |
| `/signup`          | Guest only    | Signup                               |
| `/forgot-password` | Guest only    | Password reset request               |
| `/verify-email`    | Authenticated | Email verification gate              |
| `/profile`         | Verified user | Profile page                         |
| `/settings`        | Verified user | Settings (theme, notifications, …)   |

---

## Authentication

TrustNest uses **Firebase Authentication** for identity and **backend-issued
JWTs** to authorize API calls.

**Flow**

1. The client authenticates with Firebase (email/password or Google) and gets a
   Firebase **ID token**.
2. It sends that token to the backend (`/auth/signup`, `/auth/login`,
   `/auth/google`), which verifies it with the Firebase Admin SDK, upserts the
   user in the `users` collection, and returns an **access token** (short-lived)
   and a **refresh token**.
3. The access token is attached to every API request; on expiry the client
   transparently exchanges the refresh token at `/auth/refresh`.

**Features:** email/password signup & login, Google sign-in, email verification
gate, forgot-password (Firebase reset email), persistent login ("remember me"),
protected routes, profile & settings, and account deletion.

### Firebase setup

**Client (web app)** — Firebase Console → Project settings → *Your apps* → Web
app. Copy the config into `frontend/.env` (`VITE_FIREBASE_*`). Enable the
**Email/Password** and **Google** providers under Authentication → Sign-in
method, and add your dev/prod domains to *Authorized domains*.

**Server (Admin SDK)** — Project settings → *Service accounts* → *Generate new
private key*. Put `project_id`, `client_email`, and `private_key` into
`backend/.env` as `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and
`FIREBASE_PRIVATE_KEY` (wrap the key in quotes and keep the `\n` escapes).

Also set `JWT_SECRET` (and optionally `JWT_REFRESH_SECRET`) and `MONGODB_URI`.
Without Firebase configured, the app still builds and the landing page renders;
auth actions surface a friendly "not configured" message.

---

## Deployment

**Frontend → Vercel**
- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Set the `VITE_*` environment variables in the Vercel dashboard.

**Backend → Render**
- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Set all backend environment variables in the Render dashboard.
- Add the deployed frontend origin to `CORS_ORIGINS`.

---

## Roadmap

- ✅ **Phase 1** — project setup, folder structure, integration configuration,
  the backend API base, and a complete landing page.
- ✅ **Phase 2 — Authentication & User Management** — Firebase + JWT auth,
  protected routes, profile & settings.

Upcoming phases:

1. **Dashboard** — asset, document and beneficiary management
2. **AI Claim Guidance** — Gemini-powered, step-by-step assistance
3. **Sharing & access control** — beneficiary access workflows

> Dashboard development has not started yet — do not proceed until instructed.
