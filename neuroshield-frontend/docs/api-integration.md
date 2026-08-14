# NEUROSHIELD API Integration Notes

## Assumed backend contract

This frontend is designed for a FastAPI backend and supports a route model matching the architecture described in the prompt.

### Auth

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### Dashboard and monitoring

- `GET /api/dashboard`
- `GET /api/network/events`
- `GET /api/users`
- `GET /api/devices`
- `GET /api/threats`
- `GET /api/attack-chains`
- `GET /api/trust-scores`
- `GET /api/policies`
- `GET /api/security-actions`
- `GET /api/incidents`
- `GET /api/threat-intelligence`
- `GET /api/reports`
- `GET /api/audit-logs`

## Centralized client

All requests must pass through `services/api.js` and should not be issued directly from components.

## Security notes

- Cookie-based auth is preferred.
- CSRF tokens should be attached on mutating requests when required by the backend.
- Tokens, secrets, and sensitive values are never placed in localStorage, sessionStorage, or query strings.

## Assumptions

- Exact field names and route shapes are still ASSUMPTION pending actual backend/schema confirmation.
- Mock mode intentionally mirrors the expected UI flow while the backend contract is being finalized.
