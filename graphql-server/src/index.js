const express = require("express");
const cors = require("cors");
const { ApolloServer } = require("apollo-server-express");
const { typeDefs } = require("./schema/typeDefs");
const { resolvers } = require("./resolvers");

async function start() {
  const app = express();
  app.use(cors());

  const server = new ApolloServer({
    typeDefs,
    resolvers
  });

  await server.start();

  server.applyMiddleware({
    app,
    path: "/graphql"
  });

  const port = 4000;
  app.listen(port, () => {
    console.log(`GraphQL running at http://localhost:${port}/graphql`);
  });
}

start();
