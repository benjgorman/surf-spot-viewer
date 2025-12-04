export default async function fetchWeather(req, res, next) {
  const spots = req.app.locals.spots;
  const spot = spots.find(s => s.id == req.params.id);

  if (!spot) {
    return res.status(404).json({ error: "Spot not found" });
  }

  try {
    // -----------------------------------
    // PSEUDO-CODE: Imagine we call a weather API here
    // const response = await fetch(`https://api...`);
    // const data = await response.json();
    // -----------------------------------

    // For now, we just return some fake weather data
    req.weather = {
      wave_height: [0.5, 0.7, 1.0],
      wind_speed: [8, 10, 12]
    };

    next(); // Continue to controller
  } catch (err) {
    next(err);
  }
}
