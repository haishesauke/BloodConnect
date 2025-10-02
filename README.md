# BloodConnect - Iteration 0 scaffold

## What this sets up
- Flask backend (with SQLAlchemy + Flask-Migrate skeleton)
- PostgreSQL (docker)
- Redis (docker)
- React frontend (Vite)
- Docker Compose to run everything locally
- Basic health endpoint and tests

## Quick start (requires Docker & Docker Compose)
1. Copy `.env.example` to `.env` and edit if needed.
2. Build & start services:
   ```bash
   docker-compose up --build
