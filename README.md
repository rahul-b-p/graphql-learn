# GraphQL Learn

A minimal GraphQL app with a Node/Apollo server and a React/Apollo client. This repo demonstrates full CRUD with a simple UI and JSON-backed persistence on the server.

**Contents**
- Backend: `graphql-server`
- Frontend: `graphql-client`
- Docs: `docs/`

**Quick Start**
1. Backend
2. Frontend
3. Verify GraphQL

See the detailed docs in:
- `docs/backend.md`
- `docs/frontend.md`
- `docs/graphql-checks.md`

**Prerequisites**
- Node.js (LTS recommended)
- npm

**Project Structure**
- `graphql-server/src/schema` GraphQL schema
- `graphql-server/src/resolvers` GraphQL resolvers
- `graphql-server/src/data` JSON persistence layer
- `graphql-client/src` React client

**Notes**
- The server stores data in `graphql-server/src/data/users.json`.
- The client expects the server at `http://localhost:4000/graphql`.
