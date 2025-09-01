import express from "express";

const app = express();
app.use(express.json());

const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 },
  { id: 3, name: "Tablet", price: 300 },
];

let cart = [];

app.get("/products", (_, res) => {
  res.json(products);
});

app.post("/cart", (req, res) => {
  const { productId, quantity } = req.body;
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const item = {
    productId,
    name: product.name,
    quantity,
    price: product.price,
    total: product.price * quantity,
  };

  cart.push(item);
  res.json({ message: "Item added to cart", item });
});

app.get("/cart", (_, res) => {
  const totalPrice = cart.reduce((sum, item) => sum + item.total, 0);
  res.json({ cart, totalPrice });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
