const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const config = require("../config/config");
const { v4: uuidv4 } = require("uuid");
const sendVerificationEmail = require("../services/emailService");

// ================= REGISTER (DENGAN VERIFIKASI EMAIL) ===================
const register = (req, res) => {
  const { fullname, username, email, password } = req.body;

  if (!fullname || !username || !email || !password) {
    return res.status(400).json({ message: "Semua field wajib diisi" });
  }

  // Cek email duplikat
  const checkQuery = "SELECT * FROM users WHERE email = ?";
  db.query(checkQuery, [email], async (err, result) => {
    if (err) return res.status(500).json({ message: "Kesalahan server" });
    if (result.length > 0) {
      return res.status(400).json({ message: "Email sudah terdaftar" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Token verifikasi
    const verifyToken = uuidv4();

    const insertQuery = `
      INSERT INTO users (fullname, username, email, password, verification_token)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      insertQuery,
      [fullname, username, email, hashedPassword, verifyToken],
      async (err2) => {
        if (err2)
          return res.status(500).json({ message: "Gagal menyimpan user" });

        // Kirim email verifikasi
        await sendVerificationEmail(email, verifyToken);

        res.status(201).json({
          message: "Registrasi berhasil! Cek email kamu untuk verifikasi akun.",
        });
      }
    );
  });
};

// ================= LOGIN ===================
const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email dan password wajib diisi" });

  const query = "SELECT * FROM users WHERE email = ?";
  db.query(query, [email], async (err, result) => {
    if (err) return res.status(500).json({ message: "Kesalahan server" });
    if (result.length === 0)
      return res.status(404).json({ message: "User tidak ditemukan" });

    const user = result[0];

    // Cek apakah email sudah diverifikasi
    if (!user.is_verified) {
      return res.status(403).json({
        message: "Email belum diverifikasi. Cek email kamu.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Password salah" });

    // Kirim token
    const token = jwt.sign(
      { id: user.id_user, email: user.email },
      config.jwtKey,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login berhasil",
      token,
    });
  });
};

// ================= VERIFIKASI EMAIL ===================
const verifyEmail = (req, res) => {
  const { token } = req.query;

  if (!token)
    return res
      .status(400)
      .json({ message: "Token verifikasi tidak ditemukan" });

  const query = "SELECT * FROM users WHERE verification_token = ?";
  db.query(query, [token], (err, result) => {
    if (err) return res.status(500).json({ message: "Kesalahan server" });

    if (result.length === 0) {
      return res.status(400).json({ message: "Token verifikasi tidak valid" });
    }

    const updateQuery = `
      UPDATE users SET is_verified = 1, verification_token = NULL
      WHERE verification_token = ?
    `;

    db.query(updateQuery, [token], (err2) => {
      if (err2)
        return res.status(500).json({ message: "Gagal memverifikasi email" });

      res.status(200).json({ message: "Email berhasil diverifikasi!" });
    });
  });
};

module.exports = { register, login, verifyEmail };
