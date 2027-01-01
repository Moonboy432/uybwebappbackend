const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "No token, access denied",
    });
  }

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({
      message: "Server authentication configuration error",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.id) {
      return res.status(401).json({
        message: "Invalid token payload",
      });
    }

    // Retrieve the user's CURRENT role from MongoDB.
    const user = await User.findById(decoded.id).select("_id name role status");

    if (!user) {
      return res.status(401).json({
        message: "User account not found",
      });
    }

    req.user = {
      id: user._id.toString(),
      name: user.name,
      role: user.role,
      status: user.status,
    };

    next();
  } catch (err) {
    console.error("Authentication error:", err.message);

    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};
