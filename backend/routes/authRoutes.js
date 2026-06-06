const express = require("express");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

const SECRET_KEY = "secure_attendance_secret";

function hashPassword(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json({ message: "User already exists" });
    }

    const hashedPassword = hashPassword(password);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role
    });

    await user.save();

    res.json({ message: "User registered successfully with SHA-256" });
  } catch (error) {
    res.json({ message: "Registration failed", error });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const hashedPassword = hashPassword(password);

    const user = await User.findOne({
      email,
      password: hashedPassword
    });

    if (!user) {
      return res.json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token,
      user
    });
  } catch (error) {
    res.json({ message: "Login failed", error });
  }
});

module.exports = router;