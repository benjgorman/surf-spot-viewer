import express from "express";
import cors from "cors";
import fs from "fs";
import beachRoutes from "./routes/beachRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

// Load surf spot data from local JSON file
const surfData = JSON.parse(fs.readFileSync("./surfSpots.json", "utf8"));
app.locals.spots = surfData;

// Register routes
app.use("/api/spots", beachRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(4000, () =>
  console.log("Surf Spot server running at http://localhost:4000")
);
