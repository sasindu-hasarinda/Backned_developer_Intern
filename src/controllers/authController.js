import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/db.js";

const JWT_SECRET = process.env.JWT_SECRET || "change-me";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";
const PEPPER = process.env.PEPPER || "";
const SALT_ROUNDS = Number.parseInt(process.env.SALT_ROUNDS, 10) || 10;

async function register(req, res) {
  const { username, email, password } = req.body;

  try {
    // 1️⃣ Check existing user
    const [existing] = await db.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 2️⃣ Check user count (for first admin)
    const [countResult] = await db.query(
      "SELECT COUNT(*) AS count FROM users"
    );

    const isFirstUser = countResult[0].count === 0;
    const role = isFirstUser ? "admin" : "user";

    // 3️⃣ Hash password
    const passwordHash = await bcrypt.hash(`${password}${PEPPER}`, SALT_ROUNDS);

    // 4️⃣ Insert user
    const [result] = await db.query(
      "INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)",
      [username, email, passwordHash, role]
    );

    // 5️⃣ Response
    res.status(201).json({
      id: result.insertId,
      username,
      email,
      role,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Registration failed" });
  }
}


async function login(req, res) {
  const { email, password } = req.body;

  try {
    const [rows] = await db.query(
      "SELECT id, password_hash, role, is_active FROM users WHERE email = ?",
      [email],
    );

    if (rows.length === 0) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const user = rows[0];
    if (!user.is_active) {
      return res.status(403).json({ message: "User is blocked." });
    }

    const isMatch = await bcrypt.compare(
      `${password}${PEPPER}`,
      user.password_hash,
    );
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });

    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: "Login failed." });
  }
}

export { register, login };
