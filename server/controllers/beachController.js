import { getAll, getById } from "../services/beachService.js";

export function getAllSpots(req, res) {
  res.json(getAll(req.app.locals.spots));
}

export function getSpotDetails(req, res) {
  const spot = getById(req.params.id, req.app.locals.spots);

  if (!spot) {
    return res.status(404).json({ error: "Spot not found" });
  }

  res.json(spot);
}

export function getSpotWithWeather(req, res) {
  const spot = getById(req.params.id, req.app.locals.spots);

  if (!spot) {
    return res.status(404).json({ error: "Spot not found" });
  }

  // Weather was populated by the middleware
  res.json({
    ...spot,
    weather: req.weather
  });
}
