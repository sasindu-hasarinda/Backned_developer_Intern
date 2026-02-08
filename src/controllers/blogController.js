import db from "../config/db.js";
import { generateSummary } from "../utils/summary.js";

async function createBlog(req, res) {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required." });
  }

  const summary = generateSummary(content, 20);

  try {
    const [result] = await db.query(
      "INSERT INTO blogs (title, content, summary, user_id) VALUES (?, ?, ?, ?)",
      [title, content, summary, req.user.id],
    );

    const [rows] = await db.query(
      "SELECT id, title, content, summary, user_id, created_at, updated_at FROM blogs WHERE id = ?",
      [result.insertId],
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to create blog." });
  }
}

async function listBlogs(req, res) {
  const page = Number.parseInt(req.query.page, 10) || 1;
  const limit = Number.parseInt(req.query.limit, 10) || 10;
  const offset = (page - 1) * limit;

  try {
    const [countRows] = await db.query(
      "SELECT COUNT(*) AS total FROM blogs",
    );
    const total = countRows[0]?.total || 0;

    const [rows] = await db.query(
      "SELECT id, title, summary, user_id, created_at, updated_at FROM blogs ORDER BY created_at DESC LIMIT ? OFFSET ?",
      [limit, offset],
    );

    res.json({
      page,
      limit,
      total,
      data: rows,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blogs." });
  }
}

async function getBlogById(req, res) {
  const blogId = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(blogId)) {
    return res.status(400).json({ message: "Invalid blog id." });
  }

  try {
    const [rows] = await db.query(
      "SELECT id, title, content, summary, user_id, created_at, updated_at FROM blogs WHERE id = ?",
      [blogId],
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blog." });
  }
}

async function updateBlog(req, res) {
  const blogId = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(blogId)) {
    return res.status(400).json({ message: "Invalid blog id." });
  }

  const { title, content } = req.body;
  if (!title && !content) {
    return res.status(400).json({ message: "Nothing to update." });
  }

  try {
    const [rows] = await db.query(
      "SELECT id, user_id FROM blogs WHERE id = ?",
      [blogId],
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const blog = rows[0];
    if (blog.user_id !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const summary = content ? generateSummary(content, 20) : null;

    await db.query(
      "UPDATE blogs SET title = COALESCE(?, title), content = COALESCE(?, content), summary = COALESCE(?, summary) WHERE id = ?",
      [title || null, content || null, summary, blogId],
    );

    const [updatedRows] = await db.query(
      "SELECT id, title, content, summary, user_id, created_at, updated_at FROM blogs WHERE id = ?",
      [blogId],
    );

    res.json(updatedRows[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to update blog." });
  }
}

async function deleteBlog(req, res) {
  const blogId = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(blogId)) {
    return res.status(400).json({ message: "Invalid blog id." });
  }

  try {
    const [result] = await db.query("DELETE FROM blogs WHERE id = ?", [
      blogId,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Failed to delete blog." });
  }
}

export {
  createBlog,
  listBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
};
