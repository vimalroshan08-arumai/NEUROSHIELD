# NEUROSHIELD Frontend Data Model Mapping

This document records the expected database-to-UI traceability for the security monitoring application.

## Entity mapping

- `users` table
  - REST endpoint: `GET /api/users`
  - Service: `services/user-service.js` (ASSUMPTION)
  - State: `store.state.users`
  - UI: user list/cards and detail panels

- `devices` table
  - REST endpoint: `GET /api/devices`
  - Service: `services/device-service.js` (ASSUMPTION)
  - State: `store.state.devices`
  - UI: device inventory and related security-event panels

- `network_events` table
  - REST endpoint: `GET /api/network/events`
  - Service: `services/network-service.js` (ASSUMPTION)
  - State: `store.state.networkEvents`
  - UI: timeline and event views

- `threats` table
  - REST endpoint: `GET /api/threats`
  - Service: `services/threat-service.js` (ASSUMPTION)
  - State: `store.state.threats`
  - UI: threat cards, detail panels, and SOC dashboards

- `attack_chains` table
  - REST endpoint: `GET /api/attack-chains`
  - Service: `services/attack-chain-service.js` (ASSUMPTION)
  - State: `store.state.attackChains`
  - UI: attack-chain visualization component

- `trust_scores` table
  - REST endpoint: `GET /api/trust-scores`
  - Service: `services/trust-service.js` (ASSUMPTION)
  - State: `store.state.trustScores`
  - UI: dynamic trust card and score history

- `policies` table
  - REST endpoint: `GET /api/policies`
  - Service: `services/policy-service.js` (ASSUMPTION)
  - State: `store.state.policies`
  - UI: policy management and enforcement display

- `security_actions` table
  - REST endpoint: `GET /api/security-actions`
  - Service: `services/action-service.js` (ASSUMPTION)
  - State: `store.state.actions`
  - UI: action queue, approval, and override controls

- `incidents` table
  - REST endpoint: `GET /api/incidents`
  - Service: `services/incident-service.js` (ASSUMPTION)
  - State: `store.state.incidents`
  - UI: incident list and detail pages

- `audit_logs` table
  - REST endpoint: `GET /api/audit-logs`
  - Service: `services/audit-service.js` (ASSUMPTION)
  - State: `store.state.auditLogs`
  - UI: audit screens and enforcement history

## Relationship patterns

- One-to-many: `User -> Devices`, `Device -> Network Events`, `Incident -> Threat Events`, `Policy -> Security Actions`
- Many-to-many: `Users <-> Roles`, `Threats <-> Techniques`, `Devices <-> Policies`
- The UI uses nested lists, detail panels, and tag-based selectors instead of inventing duplicate relationships.

## Assumptions

- The actual FastAPI/Pydantic/PostgreSQL contract has not yet been supplied for this repository.
- All route names and schema shapes are therefore marked as ASSUMPTION until confirmed from the backend implementation.
