# GraphQL Checks

This explains how to verify the GraphQL API is working.

**Open the GraphQL UI**
1. Start the backend.
2. Open `http://localhost:4000/graphql` in a browser.

If the UI does not appear, use any GraphQL client such as Apollo Sandbox or GraphQL Playground and point it to `http://localhost:4000/graphql`.

**Sample Queries**

Get all users:
```graphql
query {
  users {
    id
    name
    email
  }
}
```

Get a single user:
```graphql
query ($id: ID!) {
  user(id: $id) {
    id
    name
    email
  }
}
```

Create a user:
```graphql
mutation ($name: String!, $email: String!) {
  createUser(name: $name, email: $email) {
    id
    name
    email
  }
}
```

Update a user:
```graphql
mutation ($id: ID!, $name: String, $email: String) {
  updateUser(id: $id, name: $name, email: $email) {
    id
    name
    email
  }
}
```

Delete a user:
```graphql
mutation ($id: ID!) {
  deleteUser(id: $id)
}
```
