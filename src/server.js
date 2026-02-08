import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

import app from "./app.js";
import db from "./config/db.js";

const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function ensureSchema() {
  const schemaPath = path.resolve(__dirname, "../database/schema.sql");
  const sql = await fs.readFile(schemaPath, "utf-8");

  const statements = sql
    .split(";")
    .map((statement) => statement.trim())
    .filter(Boolean);

  for (const statement of statements) {
    await db.query(statement);
  }
}

async function startServer() {
  try {
    await db.query("SELECT 1");
    await ensureSchema();
    console.log("✅ Database connected successfully");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
       console.log(`📘 Swagger RUNNING at http://localhost:${PORT}/docs`);
    });
  } catch (error) {
    console.error("❌ Database connection failed");
    console.error(error.message);
    process.exit(1);
  }
}

startServer();
