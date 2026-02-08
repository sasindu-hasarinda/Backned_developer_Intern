import db from "../config/db.js";

async function listUsers(req, res) {
  try {
    const [rows] = await db.query(
      "SELECT id, username, email, role, is_active, created_at FROM users ORDER BY id",
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users." });
  }
}

async function getUserById(req, res) {
  const userId = Number.parseInt(req.params.id, 10);

  if (Number.isNaN(userId)) {
    return res.status(400).json({ message: "Invalid user id." });
  }

  if (req.user.role !== "admin" && req.user.id !== userId) {
    return res.status(403).json({ message: "Access denied." });
  }

  try {
    const [rows] = await db.query(
      "SELECT id, username, email, role, is_active, created_at FROM users WHERE id = ?",
      [userId],
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user." });
  }
}

async function updateUserRole(req, res) {
  const userId = Number.parseInt(req.params.id, 10);
  const { role } = req.body;

  if (Number.isNaN(userId)) {
    return res.status(400).json({ message: "Invalid user id." });
  }

  if (!role || !["admin", "user"].includes(role)) {
    return res.status(400).json({ message: "Invalid role." });
  }

  try {
    const [result] = await db.query(
      "UPDATE users SET role = ? WHERE id = ?",
      [role, userId],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    const [rows] = await db.query(
      "SELECT id, username, email, role, is_active, created_at FROM users WHERE id = ?",
      [userId],
    );

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to update role." });
  }
}

async function updateUserStatus(req, res) {
  const userId = Number.parseInt(req.params.id, 10);
  const { is_active: isActive } = req.body;

  if (Number.isNaN(userId)) {
    return res.status(400).json({ message: "Invalid user id." });
  }

  if (typeof isActive !== "boolean") {
    return res.status(400).json({ message: "is_active must be boolean." });
  }

  try {
    const [result] = await db.query(
      "UPDATE users SET is_active = ? WHERE id = ?",
      [isActive ? 1 : 0, userId],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    const [rows] = await db.query(
      "SELECT id, username, email, role, is_active, created_at FROM users WHERE id = ?",
      [userId],
    );

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to update status." });
  }
}

export { listUsers, getUserById, updateUserRole, updateUserStatus };
