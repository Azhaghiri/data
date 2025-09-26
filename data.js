const express = require("express");
const app = express();

const products = [
  { id: 1, name: "Shirt", price: 500 },
  { id: 2, name: "Jeans", price: 1200 },
  { id: 3, name: "Shirt", price: 1500 },
  { id: 4, name: "Jeans", price: 12500 },
  { id: 5, name: "Shirt", price: 5700 },
  { id: 6, name: "Jeans", price: 15200 },
  { id: 7, name: "Shirt", price: 4500 },
  { id: 8, name: "Jeans", price: 18200 },
  { id: 9, name: "Shirt", price: 5900 },
  { id: 10, name: "Jeans", price: 12000 },
  { id: 11, name: "Shirt", price: 5070 },
  { id: 12, name: "Jeans", price: 12800 },
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.listen(3000, () => console.log("Server running on port 3000"));
