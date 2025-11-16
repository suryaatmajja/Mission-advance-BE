const userModel = require("../models/userModel");

const createUser = (req, res) => {
  const data = req.body;

  if (!data.username || !data.email || !data.password) {
    return res.status(400).json({ message: "Body kosong atau tidak lengkap" });
  }

  userModel.createUser(data, (err, result) => {
    if (err)
      return res
        .status(500)
        .json({ message: "Gagal menambah user", error: err });
    res
      .status(201)
      .json({ message: "User berhasil ditambahkan", userId: result.insertId });
  });
};

const getAllUsers = (req, res) => {
  userModel.getAllUsers((err, result) => {
    if (err)
      return res
        .status(500)
        .json({ message: "Gagal mengambil data user", error: err });
    res.status(200).json({ message: "Sukses", data: result });
  });
};

module.exports = {
  createUser,
  getAllUsers,
};
