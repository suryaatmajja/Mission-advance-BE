const db = require("../config/db");
const upload = require("../middleware/uploadMiddleware");

const getAllMovies = (callback) => {
  const query = "SELECT * FROM movies";
  db.query(query, callback);
};

const getMovieById = (id, callback) => {
  const query = "SELECT * FROM movies WHERE id_movie = ?";
  db.query(query, [id], callback);
};

const createMovie = (data, callback) => {
  const query =
    "INSERT INTO movies (title, genre, year, rating) VALUES (?, ?, ?, ?)";
  db.query(query, [data.title, data.genre, data.year, data.rating], callback);
};

const updateMovie = (id, data, callback) => {
  const query =
    "UPDATE movies SET title = ?, genre = ?, year = ?, rating = ? WHERE id_movie = ?";
  db.query(
    query,
    [data.title, data.genre, data.year, data.rating, id],
    callback
  );
};

const deleteMovie = (id, callback) => {
  const query = "DELETE FROM movies WHERE id_movie = ?";
  db.query(query, [id], callback);
};

module.exports = {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};
