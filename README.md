# Title

TEN Day 3: Docker Compose Stack

## Internship Assignment/Day

TEN Software Engineering Internship ? Day 3 assignment.

## Problem Statement

A multi-service demo needs reproducible local wiring between a browser frontend, API, and PostgreSQL without embedding credentials.

## Objectives

- Define frontend, API, and PostgreSQL services in Compose.
- Add dependency health checks, persistent database storage, and a frontend proxy.
- Validate YAML/config structure and API behavior without claiming a Docker runtime test.

## Technologies

Docker Compose, Nginx, Node.js, Express 5, PostgreSQL 16, `pg`, Jest, Supertest, YAML.

## Tools Required

Node.js 20+ and npm for API tests/config parsing. Docker Engine and Compose v2 are required to run the stack. Docker is unavailable in the authoring environment; runtime startup was not executed.

## Architecture

Browser ? Nginx frontend (`8080`) ? Express API (`/api/`) ? PostgreSQL (`5432`, internal). Compose starts API after database health and frontend after API health. PostgreSQL data persists in named volume `postgres_data`.

## Folder Structure

- `docker-compose.yml` ? three services, health checks, and named volume
- `frontend/` ? static browser client
- `nginx/` ? API reverse proxy and frontend health endpoint
- `api/` ? Express app and Dockerfile
- `test/`, `scripts/` ? API tests and YAML structure validation
- `.env.example` ? non-secret local database name/user defaults

## Installation

Run `npm install` in this directory to install local test/config-parser dependencies. To run the containers, install Docker Engine with Compose v2 separately and then run `docker compose up --build`; Docker was not available here and has not been installed.

## Execution

With Docker available: optionally copy `.env.example` to `.env`, then run `docker compose up --build`; browse `http://localhost:8080`. Verify API health at `http://localhost:8080/api/status`. Stop with `docker compose down`; add `-v` only when intentionally deleting database data.

## Testing

Run `npm test` and `npm run validate:compose`. These verify API behavior with a stubbed database and parse/check Compose YAML structure. They do not prove container builds, service networking, health-check execution, or PostgreSQL startup. Those Docker runtime checks were not run because Docker is unavailable.

## Screenshots/Diagrams (if applicable)

No runtime screenshot is included; the service topology is described above. Capture a diagram only after running the stack.

## Key Concepts

Compose service discovery, startup health dependencies, readiness checks, reverse proxying, named volumes, environment interpolation, least exposure.

## Learning Outcomes

The YAML and app provide a three-tier development stack with persistent data and explicit health dependencies. Compose file structure and API behavior are locally checked, but container behavior still requires Docker-capable validation.

## Security Note

The example uses PostgreSQL `trust` authentication on the isolated default Compose network to avoid committing credentials; this is development-only and not appropriate for production. Do not expose the database port or use this configuration for deployed environments. No secrets are stored in the repository.
