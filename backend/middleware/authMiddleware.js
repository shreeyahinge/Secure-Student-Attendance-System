const jwt = require("jsonwebtoken");

const SECRET_KEY = "secure_attendance_secret";

function authMiddleware(req, res, next) {
  const token = req.headers.authorization;

  if (!token) {
    return res.json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    res.json({ message: "Invalid token" });
  }
}

module.exports = authMiddleware;