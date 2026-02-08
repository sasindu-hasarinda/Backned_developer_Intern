import express from "express";
import {
  authenticateToken,
  authorizeRoles,
} from "../middleware/authMiddleware.js";
import {
  createBlog,
  listBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";

const router = express.Router();

/**
 * @openapi
 * /blogs:
 *   post:
 *     tags: [Blogs]
 *     summary: Create a new blog
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BlogCreateRequest'
 *     responses:
 *       201:
 *         description: Blog created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Blog'
 *             example:
 *               id: 1
 *               title: My first post
 *               content: This is a long blog post content used for summary generation.
 *               summary: This is a long blog post content used for summary generation...
 *               user_id: 1
 *               created_at: 2026-02-07T10:00:00.000Z
 *               updated_at: 2026-02-07T10:00:00.000Z
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   get:
 *     tags: [Blogs]
 *     summary: Get all blogs
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Page size
 *     responses:
 *       200:
 *         description: Paginated blogs
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaginatedBlogs'
 *             example:
 *               page: 1
 *               limit: 10
 *               total: 1
 *               data:
 *                 - id: 1
 *                   title: My first post
 *                   summary: This is a long blog post content used for summary generation...
 *                   user_id: 1
 *                   created_at: 2026-02-07T10:00:00.000Z
 *                   updated_at: 2026-02-07T10:00:00.000Z
 */

router.post("/", authenticateToken, createBlog);
router.get("/", listBlogs);
router.get("/:id", getBlogById);

/**
 * @openapi
 * /blogs/{id}:
 *   get:
 *     tags: [Blogs]
 *     summary: Get a blog by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Blog details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Blog'
 *             example:
 *               id: 1
 *               title: My first post
 *               content: This is a long blog post content used for summary generation.
 *               summary: This is a long blog post content used for summary generation...
 *               user_id: 1
 *               created_at: 2026-02-07T10:00:00.000Z
 *               updated_at: 2026-02-07T10:00:00.000Z
 *       404:
 *         description: Not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   put:
 *     tags: [Blogs]
 *     summary: Update a blog
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BlogUpdateRequest'
 *     responses:
 *       200:
 *         description: Updated blog
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Blog'
 *             example:
 *               id: 1
 *               title: Updated title
 *               content: Updated content for summary refresh.
 *               summary: Updated content for summary refresh...
 *               user_id: 1
 *               created_at: 2026-02-07T10:00:00.000Z
 *               updated_at: 2026-02-07T10:05:00.000Z
 *       403:
 *         description: Forbidden
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   delete:
 *     tags: [Blogs]
 *     summary: Delete a blog (admin only)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Deleted
 *       403:
 *         description: Forbidden
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put("/:id", authenticateToken, updateBlog);

router.delete(
  "/:id",
  authenticateToken,
  authorizeRoles("admin"),
  deleteBlog,
);

export default router;
