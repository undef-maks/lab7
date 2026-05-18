const express = require("express");
const app = express();

app.use(express.json());

const items = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 },
];

app.get("/products", (req, res) => {
  res.status(200).json(items);
});

app.post("/products", (req, res) => {
  const { name, price } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ error: "Missing fields" });
  }
  if (price < 0 || price > 100000) {
    return res.status(422).json({ error: "Invalid price range" });
  }

  const newItem = { id: items.length + 1, name, price };
  items.push(newItem);
  res.status(201).json(newItem);
});

module.exports = app;

if (require.main === module) {
  app.listen(3000, () => console.log("Server running on port 3000"));
}
