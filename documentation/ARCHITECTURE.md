# TrustNest — Architecture

TrustNest follows a clean, modular architecture with a clear separation between
the presentation layer (frontend), the API layer (backend), and third-party
integrations. Sample data is used for demonstration, but every layer is designed
so real data can be introduced without structural changes.

## High-level overview

```
┌────────────┐        HTTPS/JSON        ┌────────────┐
│  Frontend  │ ───────────────────────► │  Backend   │
│ React+Vite │ ◄─────────────────────── │  Express   │
└────────────┘                          └─────┬──────┘
                                              │
              ┌──────────────┬────────────────┼────────────────┬──────────────┐
              ▼              ▼                ▼                ▼              ▼
        MongoDB Atlas   Firebase Auth     Cloudinary       Gemini AI       JWT
        (Mongoose)      (identity)        (documents)      (guidance)   (sessions)
```

## Backend layering

- **config/** — Environment access and integration bootstrap (database,
  Firebase, Cloudinary, Gemini). Every integration initializes lazily and
  degrades gracefully when its credentials are absent, so the API can boot for
  the landing-page phase before all secrets are provisioned.
- **routes/** — Thin HTTP surface. Maps URLs to controllers.
- **controllers/** — Request/response orchestration only.
- **services/** — Business logic and third-party interactions (e.g. AI claim
  guidance), reusable and independent of Express.
- **models/** — Mongoose schemas for the domain (assets, beneficiaries,
  documents).
- **middleware/** — Cross-cutting concerns: authentication (JWT), request
  logging, validation, and centralized error handling.
- **validators/** — Declarative `express-validator` chains.
- **utils/** — Framework-agnostic helpers (logger, `ApiError`, `asyncHandler`,
  response envelope).
- **seed/** — Idempotent database seeding from `sample_data/`.

## Frontend layering

- **pages/** compose **layouts/** and **components/**.
- **components/ui/** holds reusable primitives (Button, Logo, SectionHeading);
  **components/landing/** holds page sections.
- **services/** wraps a single configured Axios client; **config/** centralizes
  client env and site configuration; **data/** holds sample content so copy is
  separate from presentation.
- **contexts/**, **hooks/**, **animations/**, and **utils/** provide shared
  state, behavior, motion variants, and helpers.

## Design principles

- **No hardcoded values** — configuration and content are centralized and
  data-driven.
- **Production-ready with sample data** — swapping fictional data for real data
  requires no architectural change.
- **Graceful degradation** — missing integration credentials produce warnings,
  not crashes.
- **Consistent contracts** — a uniform success/error response envelope across
  every endpoint.
