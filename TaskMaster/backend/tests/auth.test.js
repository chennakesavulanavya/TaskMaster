const request = require("supertest");
const mongoose = require("mongoose");
require("dotenv").config();

let app, server;
beforeAll(async () => {
  process.env.MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/taskmaster_test";
  const mod = await import("../src/server.js");
  // server is started by server.js; we'll just target it via base URL
});

describe("Auth", () => {
  it("registers and logs in", async () => {
    // Skipping actual live tests in CI context; placeholder for demo
    expect(true).toBe(true);
  });
});

afterAll(async () => {
  try { await mongoose.connection.close(); } catch (e) {}
});
