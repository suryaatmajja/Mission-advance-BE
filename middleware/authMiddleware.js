const jwt = require("jsonwebtoken");

// Middleware untuk proteksi route
const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1]; // Ambil token dari header

  if (!token) {
    return res.status(403).json({ message: "Token tidak ditemukan" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verifikasi token
    req.user = decoded; // Simpan data user di request
    next(); // Lanjut ke controller berikutnya
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Token tidak valid atau sudah kadaluarsa" });
  }
};

module.exports = verifyToken;
