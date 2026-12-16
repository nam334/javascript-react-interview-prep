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
    origin: ["http://localhost:5173", "http://localhost:4173"],
  }),
);
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Welcome to ShopEase Backend");
});

app.listen(3000, () => {
  console.log("server running on port 3000");
});

//define variables for API caching demo
let cachedProducts = null;
let cacheTimestamp = null;

//defining TTL
const CACHE_TTL = 10 * 60 * 1000;
//TTL is in miliseconds

app.get("/products", async (req, res) => {
  try {
    if (cachedProducts && Date.now() - cacheTimestamp < CACHE_TTL) {
      console.log("Serving products from in-memory cache");
      res.set("Cache-control", "public,max-age=600");
      return res.json(cachedProducts);
    } else {
      console.log("Fetching products from Fake Store API");
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) throw new Error("Failed to fetch products");
      const result = await response.json();

      //store the fetched result in cache
      cachedProducts = result;
      cacheTimestamp = Date.now();
      // to chk if we get 200 status if data changes
      // result[0].price = 999;
      //set http caching response header
      res.set("Cache-control", "public,max-age=600");
      //send product data
      res.json(result);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong while fetching products",
    });
  }
});

//creation of post endpoint

app.post("/products", (req, res) => {
  const newProduct = req.body;
  if (!cachedProducts) cachedProducts = [];
  cachedProducts.push(newProduct);
  res.status(201).json(newProduct);
});

// NOte - Our GET endpoint fetches products from Fake Store API and stores them in cachedProducts.
// Our POST endpoint adds a product to that same array.
// So, for now, the new product exists only in our backend's memory.
// It won't be permanently saved in Fake Store API or a database.

//creating the PUT endpoint

app.put("/products/:id", (req, res) => {
  const id = req.params.id;
  const updatedData = req.body;
  const product = cachedProducts?.find((item) => item.id === Number(id));
  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }
  const updatedCachedProducts = cachedProducts?.map((item) => {
    if (item.id === Number(id)) return { ...product, ...updatedData };
    else return item;
  });
  cachedProducts = updatedCachedProducts;
  res.json(cachedProducts);
});

app.delete("/products/:id", (req, res) => {
  const id = req.params.id;
  const existingProduct = cachedProducts?.find(
    (item) => item.id === Number(id),
  );
  if (!existingProduct)
    return res.status(404).json({
      message: "Product not found",
    });
  const updatedProducts = cachedProducts?.filter(
    (item) => item.id !== Number(id),
  );
  cachedProducts = updatedProducts;
  res.json(cachedProducts);
});
