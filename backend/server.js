const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is working");
});

app.post("/api/search", async (req, res) => {
  const { query } = req.body;

  try {
    const response = await axios.get(
      `https://dummyjson.com/products/search?q=${query}`
    );
    res.json(response.data.products);
  } catch (error) {
    res.status(500).json({ error: "API error" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});