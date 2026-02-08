import jwt from "jsonwebtoken";
import db from "../config/db.js";

const JWT_SECRET = process.env.JWT_SECRET || "change-me";

// Middleware to verify JWT and extract user info
async function authenticateToken(req, res, next) {
  const token = req.header("Authorization")?.split(" ")[1];

  if (!token) {
    return res
      .status(401)
      .json({ message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const [rows] = await db.query(
      "SELECT id, role, is_active FROM users WHERE id = ?",
      [decoded.id],
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "User not found." });
    }

    if (!rows[0].is_active) {
      return res.status(403).json({ message: "User is blocked." });
    }

    req.user = { id: rows[0].id, role: rows[0].role };
    next();
  } catch (err) {
    res.status(403).json({ message: "Invalid token." });
  }
}

// Middleware to check user roles
function authorizeRoles(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ message: "Access denied. Insufficient permissions." });
    }
    next();
  };
}

export { authenticateToken, authorizeRoles };
