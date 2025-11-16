const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieControllers");
const verifyToken = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Semua route di sini wajib pakai token JWT
router.get("/", verifyToken, movieController.getAllMovies);
router.get("/:id", verifyToken, movieController.getMovieById);
router.post("/", verifyToken, movieController.createMovie);
router.put("/:id", verifyToken, movieController.updateMovie);
router.delete("/:id", verifyToken, movieController.deleteMovie);
// Upload poster
router.post("/upload", verifyToken, upload.single("poster"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "File tidak ditemukan" });
  }

  res.status(200).json({
    message: "Upload berhasil",
    filename: req.file.filename,
    path: `/uploads/${req.file.filename}`,
  });
});

module.exports = router;
