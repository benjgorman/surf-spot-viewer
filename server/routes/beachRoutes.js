import express from "express";
import { 
  getAllSpots, 
  getSpotDetails, 
  getSpotWithWeather 
} from "../controllers/beachController.js";
import fetchWeather from "../middleware/fetchWeather.js";

const router = express.Router();

router.get("/", getAllSpots);
router.get("/:id", getSpotDetails);
router.get("/:id/weather", fetchWeather, getSpotWithWeather);

export default router;
