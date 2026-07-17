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

## Environment Variables

Never commit `.env` files. Copy the provided `.env.example` in each workspace.

### Backend (`backend/.env`)

| Variable                 | Description                                        |
| ------------------------ | -------------------------------------------------- |
| `PORT`                   | API port (default `5000`)                          |
| `NODE_ENV`               | `development` / `production`                       |
| `CORS_ORIGINS`           | Comma-separated allowed frontend origins           |
| `MONGODB_URI`            | MongoDB Atlas connection string                    |
| `JWT_SECRET`             | Secret used to sign/verify JWTs                    |
| `JWT_EXPIRES_IN`         | Token lifetime (e.g. `7d`)                         |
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
| `VITE_BACKEND_URL`          | Backend base URL (no trailing `/`) |
| `VITE_FIREBASE_API_KEY`     | Firebase web API key               |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain               |
| `VITE_FIREBASE_PROJECT_ID`  | Firebase project id                |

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

| Method | Endpoint             | Description                                  |
| ------ | -------------------- | -------------------------------------------- |
| `GET`  | `/api/v1`            | API welcome/version info                     |
| `GET`  | `/api/v1/health`     | Health + integration status (db/firebase/…)  |

Feature routers (assets, beneficiaries, documents, AI guidance, auth) are added
in later phases.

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

This phase delivers project setup, folder structure, integration configuration,
the backend API base, and a complete landing page. Upcoming phases:

1. **Authentication** — Firebase + JWT sign up / login
2. **Dashboard** — asset, document and beneficiary management
3. **AI Claim Guidance** — Gemini-powered, step-by-step assistance
4. **Sharing & access control** — beneficiary access workflows

> Do not proceed to authentication until instructed.
