const request = require("supertest");
const app = require("../src/app");

let token;

describe("Task API", () => {

  beforeAll(async () => {

    await request(app)
      .post("/auth/register")
      .send({
        email: "taskuser@example.com",
        password: "123456"
      });

    const res = await request(app)
      .post("/auth/login")
      .send({
        email: "taskuser@example.com",
        password: "123456"
      });

    token = res.body.token;
  });

  test("Create task", async () => {
    const res = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Test Task",
        description: "Testing task creation"
      });

    expect(res.statusCode).toBe(201);
  });

  test("Get tasks", async () => {
    const res = await request(app)
      .get("/tasks")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });

});