const db = require("../config/db");

const createUser = (data, callback) => {
  const query =
    "INSERT INTO users (username, fullname, email, password) VALUES (?, ?, ?, ?)";
  db.query(
    query,
    [data.username, data.fullname, data.email, data.password],
    callback
  );
};

const getAllUsers = (callback) => {
  const query = "SELECT id_user AS id, username, email FROM users";
  db.query(query, callback);
};

module.exports = {
  createUser,
  getAllUsers,
};
