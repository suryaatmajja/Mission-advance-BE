const express = require("express");
const router = express.Router();
const authController = require("../controllers/authControllers");
const userController = require("../controllers/userController");
const verifyToken = require("../middleware/authMiddleware");

// REGISTER — kirim email verifikasi
router.post("/register", authController.register);

// VERIFIKASI EMAIL
router.get("/verify-email", authController.verifyEmail);

// CRUD USER
router.post("/", userController.createUser);
router.get("/", verifyToken, userController.getAllUsers);

module.exports = router;
