const userStore = require("../data/userStore");

const resolvers = {
  Query: {
    users: () => userStore.listUsers(),
    user: (_, { id }) => userStore.getUser(id)
  },
  Mutation: {
    createUser: (_, { name, email }) => userStore.createUser({ name, email }),
    updateUser: (_, { id, name, email }) =>
      userStore.updateUser(id, { name, email }),
    deleteUser: (_, { id }) => userStore.deleteUser(id)
  }
};

module.exports = { resolvers };
