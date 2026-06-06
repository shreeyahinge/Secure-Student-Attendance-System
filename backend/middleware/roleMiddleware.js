function roleMiddleware(allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.json({ message: "Access denied: Not allowed" });
    }

    next();
  };
}

module.exports = roleMiddleware;