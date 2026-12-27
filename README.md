# Job Tracker API

REST API for a job tracker, built with Express 5 and MongoDB (Mongoose). It currently provides user authentication; job tracking endpoints are not implemented yet.

## Requirements

- Node.js 20.19 or later
- A running MongoDB instance

## Setup

```bash
git clone https://github.com/singhalisha829/job-tracker-api.git
cd job-tracker-api
npm install
cp .env.example .env
```

Then fill in `.env`:

| Variable | Description |
|---|---|
| `PORT` | Port the server listens on |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret for signing access tokens |
| `REFRESH_SECRET` | Secret for signing refresh tokens |

Set `NODE_ENV=production` in production so the refresh token cookie is only sent over HTTPS.

## Running

```bash
npm run dev    # loads .env and restarts on file changes
npm start      # does not load .env; set the variables in the environment
```

## Endpoints

| Method | Path | Body | Description |
|---|---|---|---|
| GET | `/health` | | Health check |
| POST | `/api/auth/register` | `name`, `email`, `password` | Create an account |
| POST | `/api/auth/login` | `email`, `password` | Get an access token and set the refresh token cookie |
| POST | `/api/auth/refresh` | | Get a new access token and rotate the refresh token cookie |
| POST | `/api/auth/logout` | | Revoke the refresh token and clear the cookie |

When registering, `name` needs at least 2 characters and `password` 8 to 72 characters.

## Authentication

- **Access token:** returned by login and refresh, valid for 15 minutes. Protected routes expect it as `Authorization: Bearer <token>`, using the `authenticate` middleware.
- **Refresh token:** stored in an `httpOnly`, `SameSite=Strict` cookie, valid for 7 days and replaced on every refresh. Only the latest one is accepted, so logging in again ends the previous session.

## Project structure

```
src/
  app.js          Express app and routes
  server.js       Entry point
  config/         Database connection
  controllers/    Request handlers
  middleware/     Authentication, validation, error handling
  models/         Mongoose models
  routes/         Route definitions
  schemas/        Zod request schemas
  utils/          Token helpers
```
