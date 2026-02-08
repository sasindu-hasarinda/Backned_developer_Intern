import dotenv from "dotenv";
import swaggerJSDoc from "swagger-jsdoc";

dotenv.config();

const apiVersion = process.env.API_VERSION || "v1";
const serverUrl = `http://localhost:3000/api/${apiVersion}`;

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Blog Management API",
      version: "1.0.0",
      description: "API documentation for the Blog Management Platform",
    },
    servers: [
      {
        url: serverUrl,
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        RegisterRequest: {
          type: "object",
          required: ["username", "email", "password"],
          properties: {
            username: { type: "string", example: "testuser" },
            email: { type: "string", example: "testuser@example.com" },
            password: { type: "string", example: "password123" },
          },
        },
        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", example: "testuser@example.com" },
            password: { type: "string", example: "password123" },
          },
        },
        AuthToken: {
          type: "object",
          properties: {
            token: { type: "string" },
          },
        },
        User: {
          type: "object",
          properties: {
            id: { type: "integer" },
            username: { type: "string" },
            email: { type: "string" },
            role: { type: "string", enum: ["admin", "user"] },
            is_active: { type: "boolean" },
            created_at: { type: "string", format: "date-time" },
          },
          example: {
            id: 1,
            username: "testuser",
            email: "testuser@example.com",
            role: "user",
            is_active: true,
            created_at: "2026-02-07T10:00:00.000Z",
          },
        },
        Blog: {
          type: "object",
          properties: {
            id: { type: "integer" },
            title: { type: "string" },
            content: { type: "string" },
            summary: { type: "string" },
            user_id: { type: "integer" },
            created_at: { type: "string", format: "date-time" },
            updated_at: { type: "string", format: "date-time" },
          },
          example: {
            id: 1,
            title: "My first post",
            content: "This is a long blog post content used for summary generation.",
            summary: "This is a long blog post content used for summary generation...",
            user_id: 1,
            created_at: "2026-02-07T10:00:00.000Z",
            updated_at: "2026-02-07T10:00:00.000Z",
          },
        },
        BlogCreateRequest: {
          type: "object",
          required: ["title", "content"],
          properties: {
            title: { type: "string" },
            content: { type: "string" },
          },
          example: {
            title: "My first post",
            content: "This is a long blog post content used for summary generation.",
          },
        },
        BlogUpdateRequest: {
          type: "object",
          properties: {
            title: { type: "string" },
            content: { type: "string" },
          },
          example: {
            title: "Updated title",
            content: "Updated content for summary refresh.",
          },
        },
        PaginatedBlogs: {
          type: "object",
          properties: {
            page: { type: "integer" },
            limit: { type: "integer" },
            total: { type: "integer" },
            data: {
              type: "array",
              items: { $ref: "#/components/schemas/Blog" },
            },
          },
        },
        Error: {
          type: "object",
          properties: {
            message: { type: "string" },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ["./src/routes/*.js"],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
