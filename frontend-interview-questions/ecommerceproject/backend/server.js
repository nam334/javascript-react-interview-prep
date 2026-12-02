// require() loads a Node.js module or package.
// Here, we're importing the Express package we installed.
// express is now a function we can use to create an application.

// app.listen() makes the server available to receive incoming requests.
// app.get() matches the incoming GET request to /products and executes its callback.

const express = require("express");
const cors = require("cors");

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.get("/", (req, res) => {
  res.send("Welcome to ShopEase Backend");
});

app.listen(3000, () => {
  console.log("server running on port 3000");
});

app.get("/products", async (req, res) => {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) throw new Error("Failed to fetch products");
    const result = await response.json();
    //set http caching response header
    res.set("Cache-control", "public,max-age=600");
    //send product data
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong while fetching products",
    });
  }
});
