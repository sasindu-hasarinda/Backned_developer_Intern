import request from "supertest";
import app from "../src/app.js";

describe("Authentication Endpoints", () => {
  const uniqueId = Date.now();
  const testEmail = `testuser-${uniqueId}@example.com`;
  const testPassword = "password123";

  it("should register a new user", async () => {
    const res = await request(app).post("/api/v1/auth/register").send({
      username: `testuser-${uniqueId}`,
      email: testEmail,
      password: testPassword,
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body).toHaveProperty("email", testEmail);
  });

  it("should login an existing user", async () => {
    const res = await request(app).post("/api/v1/auth/login").send({
      email: testEmail,
      password: testPassword,
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("token");
  });
});
