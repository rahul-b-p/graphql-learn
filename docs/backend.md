# Backend Setup

**Location**
- `graphql-server`

**Install**
1. `cd graphql-server`
2. `npm install`

**Run**
1. `npm start`
2. Server runs at `http://localhost:4000/graphql`

**Key Files**
- `graphql-server/src/index.js` server entry
- `graphql-server/src/schema/typeDefs.js` schema
- `graphql-server/src/resolvers/index.js` resolvers
- `graphql-server/src/data/userStore.js` data access
- `graphql-server/src/data/users.json` persisted data

**Data Persistence**
- All create, update, and delete operations write to `graphql-server/src/data/users.json`.
- On startup the server loads existing users from that file.
