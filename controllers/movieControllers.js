const movieModel = require("../models/movieModel");

const getAllMovies = (req, res) => {
  movieModel.getAllMovies((err, results) => {
    if (err) {
      return res
        .status(500)
        .json({ message: "Gagal mengambil data movie", error: err });
    }
    res.status(200).json({ message: "Berhasil", data: results });
  });
};

const getMovieById = (req, res) => {
  const id = req.params.id;
  movieModel.getMovieById(id, (err, results) => {
    if (err) return res.status(500).json({ message: "Error", error: err });
    if (results.length === 0)
      return res.status(404).json({ message: "Movie tidak ditemukan" });
    res.status(200).json({ message: "Berhasil", data: results[0] });
  });
};

const createMovie = (req, res) => {
  const data = req.body;
  if (!data.title || !data.genre) {
    return res.status(400).json({ message: "Pastikan semua form terisi" });
  }
  movieModel.createMovie(data, (err, results) => {
    if (err)
      return res
        .status(500)
        .json({ message: "Gagal menambah movie", error: err });
    res
      .status(201)
      .json({ message: "Movie berhasil ditambahkan", id: results.insertId });
  });
};

const updateMovie = (req, res) => {
  const id = req.params.id;
  const data = req.body;
  movieModel.updateMovie(id, data, (err, results) => {
    if (err)
      return res
        .status(500)
        .json({ message: "Gagal update movie", error: err });
    res.status(200).json({ message: "Movie berhasil diperbarui" });
  });
};

const deleteMovie = (req, res) => {
  const id = req.params.id;
  movieModel.deleteMovie(id, (err, results) => {
    if (err)
      return res
        .status(500)
        .json({ message: "Gagal menghapus movie", error: err });
    res.status(200).json({ message: "Movie berhasil dihapus" });
  });
};

module.exports = {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};
