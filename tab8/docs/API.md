# API Overview

Base URL: `/api/v1`

- GET `/health` — liveness/readiness
- GET `/test/questions/{module}` — cached questions (Edge)
- GET `/test/progress/{sessionId}` — SSE progress (Edge)
- POST `/test/start` — start session (Node)

See OpenAPI in `docs/openapi.yaml` (to be generated).