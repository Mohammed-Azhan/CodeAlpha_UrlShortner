import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { nanoid } from "nanoid";
import connectDB from "./utils/db.js";
import urlModel from "./models/urlModel.js";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
app.use(express.json());

// Allow frontend access - adjust this for production!
app.use(cors({
  origin: ["http://localhost:5173"] // Add production domain later
}));

const port = process.env.PORT || 3001;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 🟢 Serve frontend build (only after /api routes)
app.use(express.static(path.join(__dirname, "../frontend/dist")));

// 📌 API Route - shorten URL
app.post("/shortenurl", async (req, res) => {
  const url = req.body.url;

  const generateId = nanoid(5);
  const newUrl = `http://localhost:${port}/${generateId}`; // Use dynamic port

  try {
    const insertData = await new urlModel({
      url,
      shortUrl: newUrl
    }).save();

    return res.status(201).json({ url: newUrl, status: true });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
});

// 📌 Redirection Route
app.get("/:url", async (req, res) => {
  const id = req.params.url;
  const fullShortUrl = `http://localhost:${port}/${id}`; // Match saved format

  try {
    const findUrl = await urlModel.findOne({ shortUrl: fullShortUrl });

    if (findUrl) {
      findUrl.visited += 1;
      await findUrl.save();
      return res.redirect(findUrl.url);
    } else {
      return res.status(404).json({ message: "Invalid URL" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
});

// 🟢 Catch-all to serve React app
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

// 🔗 Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
  connectDB();
});
