const multer = require("multer");
const path = require("path");

// Tentukan lokasi penyimpanan file
const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, "./uploads"); // folder tujuan
  },
  filename: (req, file, callback) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    callback(null, uniqueName);
  },
});

// Filter format file
const fileFilter = (req, file, callback) => {
  const allowedTypes = /jpg|jpeg|png|webp/;
  const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());

  if (ext) {
    callback(null, true);
  } else {
    callback(new Error("Format file tidak didukung"), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
});

module.exports = upload;
