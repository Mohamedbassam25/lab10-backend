Todo API

A small REST API for a to-do list, built with Express 5 and MongoDB through Mongoose. It ships with a Jest test suite, a Docker image, Docker Compose for local runs, and a GitHub Actions workflow that runs the tests and a Docker build on every push. Built for a web development course (fall 2026).

## Stack

- Node.js 22, Express 5
- MongoDB 7 with Mongoose 9
- CORS, origin taken from `CLIENT_URL`
- Jest and Supertest
- Docker, Docker Compose, GitHub Actions

## Run locally

Needs Node 22+ and a MongoDB instance you can reach.

```bash
npm install
npm start
```

The server listens on `PORT` (default `5000`) on all interfaces, and connects to `MONGO_URI`.

| Variable | Default | What it does |
| --- | --- | --- |
| `PORT` | `5000` | Port the HTTP server listens on |
| `MONGO_URI` | `mongodb://localhost:27017/lab` | MongoDB connection string |
| `CLIENT_URL` | `*` | Allowed CORS origin |

The HTTP server starts before the database connection, so a failed connection is logged (`MongoDB error: ...`) rather than killing the process.

## Endpoints

Base path: `/api`.

| Method | Path | What it does | Responses |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Health check | `200` `{ "status": "ok" }` |
| `GET` | `/api/todos` | List all todos | `200` array of todos |
| `POST` | `/api/todos` | Create a todo | `201` the created todo, `400` if `title` is missing |

A todo is `{ "_id": "...", "title": "..." }`. `title` is required.

## Tests

`npm test` — Jest with Supertest. One test: it calls `GET /api/health` against the app without starting a server or touching the database. The suite covers the health endpoint only; the todo routes have no tests yet.

## Docker

```bash
docker build -t todo-api .
docker run --rm -p 5000:5000 -e MONGO_URI="mongodb://your-host:27017/lab" todo-api
```

The image is `node:22-alpine`, installs production dependencies only, runs as the non-root `node` user, and exposes port 5000.

## Docker Compose

`docker compose up --build` brings up `api` (built from the Dockerfile, on localhost:5000, waiting for Mongo's health check) and `mongo` (`mongo:7`, health-checked, data in the named volume `mongo-data`).

## CI

`.github/workflows/ci.yml` runs on every push and pull request to `main`: checkout, Node 22, `npm ci`, `npm test`, then `docker build` as a build check.

## Not included

No update or delete endpoints, no authentication, no pagination, no rate limiting, no frontend. The data model is a single `title` field
