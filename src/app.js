import express from "express";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";

import authRoutes from "./routes/auth.js";
import blogRoutes from "./routes/blogs.js";
import userRoutes from "./routes/users.js";
import swaggerSpec from "./config/swagger.js";

dotenv.config();

const app = express();
const apiVersion = process.env.API_VERSION || "v1";
const apiBasePath = `/api/${apiVersion}`;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "API running" });
});

app.get(`${apiBasePath}/health`, (req, res) => {
  res.json({ status: "OK", message: "API running" });
});

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/docs.json", (req, res) => {
  res.json(swaggerSpec);
});

app.use(`${apiBasePath}/auth`, authRoutes);
app.use(`${apiBasePath}/blogs`, blogRoutes);
app.use(`${apiBasePath}/users`, userRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

export default app;
