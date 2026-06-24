const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Register User
router.post("/register", async (req, res) => {
try {
const { name, email, password } = req.body;

const existingUser = await User.findOne({ email });

if (existingUser) {
  return res.status(400).json({
    message: "User already exists",
  });
}

const user = new User({
  name,
  email,
  password,
});

await user.save();

res.status(201).json({
  message: "User registered successfully",
  user,
});

} catch (err) {
console.log(err);

res.status(500).json({
  message: err.message,
});

}
});

// Get All Users
router.get("/", async (req, res) => {
try {
const users = await User.find({});

res.status(200).json(users);

} catch (err) {
console.log(err);

res.status(500).json({
  message: err.message,
});

}
});

// Login User
router.post("/login", async (req, res) => {
try {
const { email, password } = req.body;

const user = await User.findOne({ email });

if (!user) {
  return res.status(400).json({
    message: "User not found",
  });
}

if (user.password !== password) {
  return res.status(400).json({
    message: "Invalid Password",
  });
}

res.status(200).json({
  message: "Login Successful",
  user,
});

} catch (err) {
console.log(err);

res.status(500).json({
  message: err.message,
});

}
});

module.exports = router;