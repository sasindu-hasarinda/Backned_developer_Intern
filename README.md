# Blog Management Platform

## Project Overview

This is a backend system for a Blog Management Platform built using Node.js, Express.js, MySQL, and Docker. It supports user authentication, role-based access control, blog creation and management, and automatic blog summarization.

## Features

- User registration and login with JWT-based authentication.
- Role-based access control (Admin and User roles).
- Blog management (create, read, update, delete) with pagination.
- Automatic blog summarization.
- Dockerized setup for easy deployment.

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- Docker and Docker Compose

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Backend_developer
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example` and configure your environment variables.
4. Start the application using Docker:
   ```bash
   docker-compose up
   ```
5. Or run locally:
   ```bash
   npm run dev
   ```

### API Endpoints

Base path: `/api/v1`

#### Authentication

- **POST /api/v1/auth/register**: Register a new user.
- **POST /api/v1/auth/login**: Login and receive a JWT token.

#### Users

- **GET /api/v1/users**: Get all users (Admin only).
- **GET /api/v1/users/:id**: Get user by ID (Protected).
- **PUT /api/v1/users/:id/role**: Update user role (Admin only).
- **PUT /api/v1/users/:id/status**: Block/unblock user (Admin only).

#### Blogs

- **POST /api/v1/blogs**: Create a new blog (Protected).
- **GET /api/v1/blogs**: Get all blogs (Pagination required).
- **GET /api/v1/blogs/:id**: Get blog by ID.
- **PUT /api/v1/blogs/:id**: Update blog (Owner or Admin only).
- **DELETE /api/v1/blogs/:id**: Delete blog (Admin only).

### Database Schema

Refer to [database/schema.sql](database/schema.sql) for the database schema.

**Tables**

- `users`: stores user profiles, hashed passwords, and roles.
- `blogs`: stores blog posts with summaries and a foreign key to `users`.

To create an admin user, update a user record in MySQL:
```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

To block a user:
```sql
UPDATE users SET is_active = 0 WHERE email = 'user@example.com';
```

### Postman Collection

Import [postman_collection.json](postman_collection.json) into Postman to test the API.

## License

This project is licensed under the MIT License.
