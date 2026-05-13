function isAdmin(req, res, next) {
  try {
    if (req.user && req.user.role === "admin") {
      return next();
    }

    return res.status(403).json({ message: "Admin access only" });

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
module.exports = isAdmin;