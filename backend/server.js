import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

const API_KEY = "d08e3c3c5436473b8f31fc13dac2bb45"; // 🔹 Replace with your key

app.get("/recipes", async (req, res) => {
  const ingredients = req.query.ingredients; // from frontend search
  try {
    const response = await fetch(
      `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&number=5&apiKey=${API_KEY}`
    );
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch recipes" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
