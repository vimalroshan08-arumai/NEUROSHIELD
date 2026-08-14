# NEUROSHIELD Frontend

A modular, security-first frontend built with HTML, CSS, and vanilla JavaScript for a NEUROSHIELD SOC console.

## Features

- Secure login screen with session-aware auth flow
- Dashboard and monitoring views for threats, devices, users, network activity, trust, and policies
- Centralized REST API client and mock API mode
- Lightweight state store with custom event subscriptions
- SPA routing using the History API
- Reusable custom elements for SOC widgets and tables
- Dark and light themes, responsive layout, and accessibility-aware UI
- Security-focused validation, sanitization, and error handling

## Run locally

Open the app in a browser from this folder:

```bash
cd /workspaces/NEUROSHIELD/neuroshield-frontend
python3 -m http.server 8080
```

Then open:

- http://localhost:8080/login.html
- http://localhost:8080/index.html

## Architecture

- `components/` reusable UI elements
- `services/` REST, auth, and monitoring logic
- `state/` centralized store and selectors
- `router/` route definitions and guards
- `mock/` scenarios for offline or demo mode
- `css/` design tokens and styles
- `docs/` mapping and integration documentation

## Important notes

- Cookie-based auth is preferred, with CSRF headers on mutating requests.
- Real backend routes remain authoritative; mock mode is for demo scenarios.
- Assumptions are explicitly documented where the backend contract is not yet supplied.
