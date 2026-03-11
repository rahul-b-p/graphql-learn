const fs = require("fs");
const path = require("path");

const dataFile = path.join(__dirname, "users.json");

function loadUsers() {
  try {
    const raw = fs.readFileSync(dataFile, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveUsers(nextUsers) {
  fs.writeFileSync(dataFile, JSON.stringify(nextUsers, null, 2), "utf8");
}

let users = loadUsers();

function listUsers() {
  return users;
}

function getUser(id) {
  return users.find(user => user.id === id) || null;
}

function createUser({ name, email }) {
  const user = {
    id: String(users.length + 1),
    name,
    email
  };

  users = [...users, user];
  saveUsers(users);
  return user;
}

function updateUser(id, { name, email }) {
  const index = users.findIndex(user => user.id === id);
  if (index === -1) return null;

  const updated = {
    ...users[index],
    ...(name ? { name } : {}),
    ...(email ? { email } : {})
  };

  users = [
    ...users.slice(0, index),
    updated,
    ...users.slice(index + 1)
  ];

  saveUsers(users);
  return updated;
}

function deleteUser(id) {
  const index = users.findIndex(user => user.id === id);
  if (index === -1) return false;

  users = [...users.slice(0, index), ...users.slice(index + 1)];
  saveUsers(users);
  return true;
}

module.exports = {
  listUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser
};
