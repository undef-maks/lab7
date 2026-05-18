const request = require("supertest");
const app = require("./server");

describe("POST /products", () => {
  const start = Date.now();
  it("Positive: should create a new product with valid data", async () => {
    const res = await request(app)
      .post("/products")
      .send({ name: "Tablet", price: 300 });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.name).toBe("Tablet");
  });

  it("Negative: should fail if data is missing", async () => {
    const res = await request(app).post("/products").send({ name: "Broken" });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error", "Missing fields");
  });

  it("Boundary: should fail if price is out of range (>100000)", async () => {
    const res = await request(app)
      .post("/products")
      .send({ name: "Luxury", price: 100001 });

    expect(res.statusCode).toBe(422);
    expect(res.body).toHaveProperty("error", "Invalid price range");
  });
});
