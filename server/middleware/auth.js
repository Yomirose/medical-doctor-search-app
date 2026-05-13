const jwt = require("jsonwebtoken");

async function protectData(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Not authorized" });
  };

  try {
    const decode = await jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decode;
    next();

  } catch (error) {
    return res.status(401).json({ message: "Invalid token", error: error.message });
  }
}
module.exports = protectData;