const request = require("supertest");
const app = require("../src/app");

describe("Auth API", () => {

  test("Register new user", async () => {

    const email = `test${Date.now()}@example.com`;

    const res = await request(app)
      .post("/auth/register")
      .send({
        email: email,
        password: "123456"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.email).toBe(email);
  });

  test("Login user", async () => {

    const email = `login${Date.now()}@example.com`;

    await request(app)
      .post("/auth/register")
      .send({
        email,
        password: "123456"
      });

    const res = await request(app)
      .post("/auth/login")
      .send({
        email,
        password: "123456"
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

});