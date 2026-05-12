import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import route from "./routes/product.routes.js";
import cors from "cors";
import path from "path";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = path.resolve();

// allows us to accept JSON data in the res.body
app.use(express.json());

// middleware for cors policy
if (process.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173",
    }),
  );
}

// routes middleware
app.use("/api", route);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist")));

  app.get((req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}

connectDB()
  .then(() => {
    app.listen(3000, () => {
      console.log("Server started at http://localhost:3000");
    });
  })
  .catch((error) => {
    console.error("An error occurred: ", error.message);
  });
