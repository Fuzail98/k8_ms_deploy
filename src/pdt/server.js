const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());

app.use(cors());

app.get("/products", (req, res) => {
  res.json([
    { id: 1, name: "Laptop", price: 500 },
    { id: 2, name: "Phone", price: 300 },
  ]);
});

app.listen(4000, () => console.log("Product service running on 4000"));
